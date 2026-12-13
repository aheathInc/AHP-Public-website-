import { Component, OnInit, computed, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { RouterLink } from "@angular/router";
import { ASSETS, PAGES } from "../content/site-content";
import {
  NewsService,
  Post,
  PostDraft,
  formatDate,
  newsEnabled,
  slugify,
} from "../news/news.service";
import { PostBody } from "../news/post-body";

type View = "loading" | "off" | "signed-out" | "not-admin" | "list" | "edit";

const blank = (): PostDraft => ({
  slug: "",
  kind: "news",
  title: "",
  summary: "",
  body: "",
  cover_url: null,
  cover_alt: "",
  published: false,
});

/**
 * Admin screen for news and announcements. Sign-in, permissions and storage
 * are enforced by Supabase (see supabase/schema.sql); this page only offers
 * the forms.
 */
@Component({
  selector: "admin-page",
  standalone: true,
  imports: [FormsModule, RouterLink, PostBody],
  templateUrl: "./admin.html",
  styleUrl: "./admin.css",
})
export class AdminPage implements OnInit {
  readonly page = PAGES.admin;
  readonly assets = ASSETS;
  readonly view = signal<View>("loading");
  /** Sign-in and status screens use the centred card layout. */
  readonly gate = computed(() => this.view() !== "list" && this.view() !== "edit");
  readonly showPassword = signal(false);
  readonly email = signal("");
  readonly posts = signal<Post[]>([]);
  readonly editing = signal<Post | null>(null);
  readonly busy = signal(false);
  readonly error = signal("");
  readonly notice = signal("");
  readonly confirmDelete = signal(false);
  readonly preview = signal(false);
  readonly date = formatDate;
  draft: PostDraft = blank();
  slugTouched = false;
  loginEmail = "";
  loginPassword = "";
  private readonly news = inject(NewsService);
  readonly drafts = computed(() => this.posts().filter((p) => !p.published).length);

  async ngOnInit() {
    if (typeof window !== "undefined" && window.__PRERENDER__) return;
    if (!newsEnabled()) return this.view.set("off");
    try {
      const session = await this.news.session();
      if (!session) return this.view.set("signed-out");
      this.email.set(session.user.email ?? "");
      await this.enter();
    } catch {
      this.view.set("signed-out");
    }
  }

  private async enter() {
    try {
      if (!(await this.news.isAdmin())) return this.view.set("not-admin");
      await this.refresh();
      this.view.set("list");
    } catch (e) {
      this.fail(e);
      this.view.set("signed-out");
    }
  }

  private async refresh() {
    this.posts.set(await this.news.all());
  }

  private fail(e: unknown) {
    // Supabase returns plain error objects, not Error instances.
    const message =
      e && typeof e === "object" && "message" in e
        ? String((e as { message: unknown }).message)
        : typeof e === "string"
          ? e
          : "";
    this.error.set(
      /duplicate key|posts_slug_key/.test(message)
        ? "Another post already uses this web address. Change the address and save again."
        : /Invalid login/.test(message)
          ? "That email and password didn’t match. Please try again."
          : /permission denied|42501/.test(message)
            ? "The news database isn’t fully set up yet. Run the latest supabase/schema.sql in the Supabase SQL Editor, then try again."
            : /Email not confirmed/.test(message)
              ? "This login hasn’t been confirmed yet. In Supabase, open Authentication → Users and confirm it."
              : message || "Something went wrong. Please try again.",
    );
  }

  async signIn() {
    this.error.set("");
    this.busy.set(true);
    try {
      await this.news.signIn(this.loginEmail.trim(), this.loginPassword);
      this.loginPassword = "";
      this.email.set(this.loginEmail.trim());
      await this.enter();
    } catch (e) {
      this.fail(e);
    } finally {
      this.busy.set(false);
    }
  }

  async signOut() {
    await this.news.signOut();
    this.posts.set([]);
    this.view.set("signed-out");
  }

  create() {
    this.editing.set(null);
    this.draft = blank();
    this.slugTouched = false;
    this.openEditor();
  }

  edit(post: Post) {
    this.editing.set(post);
    const { slug, kind, title, summary, body, cover_url, cover_alt, published } = post;
    this.draft = { slug, kind, title, summary, body, cover_url, cover_alt, published };
    this.slugTouched = true;
    this.openEditor();
  }

  private openEditor() {
    this.error.set("");
    this.notice.set("");
    this.confirmDelete.set(false);
    this.preview.set(false);
    this.view.set("edit");
    queueMicrotask(() => document.getElementById("post-title")?.focus());
  }

  titleChanged() {
    if (!this.slugTouched) this.draft.slug = slugify(this.draft.title);
  }

  slugChanged() {
    this.slugTouched = true;
    this.draft.slug = slugify(this.draft.slug);
  }

  async save(publish?: boolean) {
    this.error.set("");
    if (publish !== undefined) this.draft.published = publish;
    if (!this.draft.title.trim()) return this.error.set("Add a title first.");
    this.draft.slug = slugify(this.draft.slug || this.draft.title);
    if (!this.draft.slug)
      return this.error.set("Add a web address using letters or numbers.");
    if (this.draft.cover_url && !this.draft.cover_alt.trim())
      return this.error.set(
        "Describe the image in a few words, for people who can’t see it.",
      );
    this.busy.set(true);
    try {
      const saved = await this.news.save(this.editing()?.id ?? null, {
        ...this.draft,
        title: this.draft.title.trim(),
        summary: this.draft.summary.trim(),
      });
      this.editing.set(saved);
      await this.refresh();
      this.notice.set(
        saved.published
          ? "Published. Visitors can see it now."
          : "Saved as a draft. Only admins can see it.",
      );
    } catch (e) {
      this.fail(e);
    } finally {
      this.busy.set(false);
    }
  }

  async remove() {
    const post = this.editing();
    if (!post) return;
    this.busy.set(true);
    try {
      await this.news.remove(post.id);
      await this.refresh();
      this.view.set("list");
      this.notice.set(`Deleted “${post.title}”.`);
    } catch (e) {
      this.fail(e);
    } finally {
      this.busy.set(false);
      this.confirmDelete.set(false);
    }
  }

  async upload(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.error.set("");
    if (file.size > 5 * 1024 * 1024)
      return this.error.set("Images must be 5 MB or smaller.");
    this.busy.set(true);
    try {
      this.draft.cover_url = await this.news.uploadImage(file);
    } catch (e) {
      this.fail(e);
    } finally {
      this.busy.set(false);
      input.value = "";
    }
  }

  back() {
    this.notice.set("");
    this.error.set("");
    this.view.set("list");
  }
}
