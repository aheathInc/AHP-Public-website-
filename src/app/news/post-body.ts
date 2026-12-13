import { Component, computed, input } from "@angular/core";
import { NgTemplateOutlet } from "@angular/common";

type Inline = { text: string; href?: string };
type Block =
  | { type: "p"; parts: Inline[] }
  | { type: "h"; parts: Inline[] }
  | { type: "ul"; items: Inline[][] };

const LINK = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;

function inline(text: string): Inline[] {
  const out: Inline[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    if (m.index > last) out.push({ text: text.slice(last, m.index) });
    out.push({ text: m[1], href: m[2] });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ text: text.slice(last) });
  return out;
}

/**
 * Simple, safe formatting for post bodies. Blank lines separate paragraphs;
 * "## " starts a heading; lines starting "- " make a list; [text](https://…)
 * makes a link. Everything is rendered as text, never as HTML.
 */
export function parseBody(body: string): Block[] {
  return body
    .replace(/\r\n?/g, "\n")
    .split(/\n{2,}/)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk): Block => {
      const lines = chunk.split("\n");
      if (lines.every((l) => /^[-*] /.test(l.trim())))
        return {
          type: "ul",
          items: lines.map((l) => inline(l.trim().slice(2))),
        };
      if (chunk.startsWith("## "))
        return { type: "h", parts: inline(chunk.slice(3)) };
      return { type: "p", parts: inline(lines.join(" ")) };
    });
}

@Component({
  selector: "post-body",
  standalone: true,
  template: `@for (block of blocks(); track $index) {
      @switch (block.type) {
        @case ("h") {
          <h2>
            <ng-container
              *ngTemplateOutlet="parts; context: { $implicit: block.parts }"
            />
          </h2>
        }
        @case ("ul") {
          <ul>
            @for (item of block.items; track $index) {
              <li>
                <ng-container
                  *ngTemplateOutlet="parts; context: { $implicit: item }"
                />
              </li>
            }
          </ul>
        }
        @default {
          <p>
            <ng-container
              *ngTemplateOutlet="parts; context: { $implicit: block.parts }"
            />
          </p>
        }
      }
    }
    <ng-template #parts let-parts
      >@for (part of parts; track $index) {
        @if (part.href) {
          <a [href]="part.href" rel="noopener noreferrer">{{ part.text }}</a>
        } @else {
          {{ part.text }}
        }
      }</ng-template
    >`,
  imports: [NgTemplateOutlet],
  styles: `
    :host {
      display: block;
      font-size: 18px;
      line-height: 1.75;
      color: var(--ink-soft);
    }
    h2 {
      font-size: clamp(24px, 2.4vw, 30px);
      color: var(--navy);
      margin: 40px 0 16px;
    }
    p {
      margin: 0 0 20px;
    }
    ul {
      margin: 0 0 20px;
      padding-left: 22px;
    }
    li {
      margin-bottom: 8px;
    }
    a {
      color: var(--teal-text);
      font-weight: 600;
    }
  `,
})
export class PostBody {
  readonly body = input("");
  readonly blocks = computed(() => parseBody(this.body()));
}
