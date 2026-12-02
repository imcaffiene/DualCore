import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef } from "react";

type TableProps = {
  headers: string[];
  rows: string[][];
};

function Table({ headers, rows }: TableProps) {
  return (
    <div
      className="my-10 overflow-x-auto rounded-xl"
      style={{
        border: "1px solid hsl(var(--border))",
        background: "hsl(var(--bg2))",
      }}
    >
      <table className="w-full border-collapse">
        <thead style={{ background: "hsl(var(--bg2))" }}>
          <tr>
            {headers.map((header, index) => (
              <th
                key={index}
                className="px-6 py-4 text-left font-semibold"
                style={{
                  color: "hsl(var(--foreground))",
                  borderBottom: "1px solid hsl(var(--border))",
                  fontSize: "1rem",
                  letterSpacing: "-0.01em",
                }}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className="px-6 py-4 align-top"
                  style={{
                    color: "hsl(var(--text2))",
                    borderBottom:
                      rowIndex === rows.length - 1 ? "none" : "1px solid hsl(var(--border))",
                    fontSize: "1rem",
                    lineHeight: 1.7,
                  }}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

type CodeProps = ComponentPropsWithoutRef<"code">;
type PreProps = ComponentPropsWithoutRef<"pre">;

export function getMdxComponents(): MDXComponents {
  return {
    Table,

    h1: ({ children, ...props }) => (
      <h1
        className="mt-10 mb-5 font-sans font-bold leading-[1.15]"
        style={{
          color: "hsl(var(--foreground))",
          fontSize: "clamp(2rem, 1.65rem + 1.25vw, 2.75rem)",
          letterSpacing: "-0.02em",
          textTransform: "none",
        }}
        {...props}
      >
        {children}
      </h1>
    ),

    h2: ({ children, ...props }) => (
      <h2
        className="mt-12 mb-5 font-sans font-semibold leading-tight"
        style={{
          color: "hsl(var(--primary))",
          fontSize: "clamp(1.625rem, 1.4rem + 1vw, 2.125rem)",
          letterSpacing: "-0.012em",
          textTransform: "none",
          borderBottom: "1px solid rgba(29,107,74,0.22)",
          paddingBottom: "10px",
        }}
        {...props}
      >
        {children}
      </h2>
    ),

    h3: ({ children, ...props }) => (
      <h3
        className="mt-8 mb-3 font-sans text-[1.375rem] font-semibold leading-snug md:text-2xl"
        style={{
          color: "hsl(var(--primary))",
          letterSpacing: "-0.006em",
          textTransform: "none",
        }}
        {...props}
      >
        {children}
      </h3>
    ),

    p: ({ children, ...props }) => (
      <p
        className="mb-6 font-serif"
        style={{
          color: "hsl(var(--text2))",
          fontWeight: 400,
        }}
        {...props}
      >
        {children}
      </p>
    ),

    a: ({ href, children, ...props }) => (
      <a
        href={href}
        target={href?.startsWith("http") ? "_blank" : undefined}
        rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
        className="transition-colors duration-200"
        style={{
          color: "hsl(var(--primary))",
          textDecoration: "underline",
          textUnderlineOffset: 3,
          textDecorationThickness: 1,
        }}
        {...props}
      >
        {children}
      </a>
    ),

    ul: ({ children, ...props }) => (
      <ul
        className="mb-6 list-disc space-y-2 font-serif"
        style={{
          color: "hsl(var(--text2))",
          fontWeight: 400,
          paddingLeft: "1.5em",
        }}
        {...props}
      >
        {children}
      </ul>
    ),

    ol: ({ children, ...props }) => (
      <ol
        className="mb-6 list-decimal space-y-2 font-serif"
        style={{
          color: "hsl(var(--text2))",
          fontWeight: 400,
          paddingLeft: "1.5em",
        }}
        {...props}
      >
        {children}
      </ol>
    ),

    li: ({ children, ...props }) => (
      <li
        className="pl-1"
        style={{
          color: "hsl(var(--text2))",
          fontWeight: 400,
        }}
        {...props}
      >
        {children}
      </li>
    ),

    blockquote: ({ children, ...props }) => (
      <blockquote
        className="mb-6 border-l-[3px] py-3 pl-6 font-serif italic"
        style={{
          borderColor: "hsl(var(--primary))",
          color: "hsl(var(--text2))",
          background: "rgba(29,107,74,0.03)",
        }}
        {...props}
      >
        {children}
      </blockquote>
    ),

    code: ({ className, children, ...props }: CodeProps) => {
      const isInline = !className;

      if (isInline) {
        return (
          <code
            className="rounded px-2 py-0.5 font-mono"
            style={{
              background: "hsl(var(--border))",
              color: "hsl(var(--primary))",
              fontSize: "0.85em",
            }}
            {...props}
          >
            {children}
          </code>
        );
      }

      return (
        <code
          className={`font-mono ${className ?? ""}`}
          style={{
            color: "hsl(var(--foreground))",
            fontSize: "1rem",
            lineHeight: 1.8,
          }}
          {...props}
        >
          {children}
        </code>
      );
    },

    pre: ({ children, ...props }: PreProps) => (
      <pre
        className="mb-8 overflow-x-auto rounded-xl p-6"
        style={{
          background: "hsl(var(--bg2))",
          border: "1px solid hsl(var(--border))",
          fontSize: "1rem",
        }}
        {...props}
      >
        {children}
      </pre>
    ),

    hr: ({ ...props }) => (
      <hr
        className="my-12 border-t"
        style={{ borderColor: "hsl(var(--border))" }}
        {...props}
      />
    ),

    img: ({ src, alt, ...props }) => (
      <img
        src={src}
        alt={alt || ""}
        className="my-10 w-full rounded-xl object-cover"
        style={{
          border: "1px solid hsl(var(--border))",
          display: "block",
        }}
        loading="lazy"
        {...props}
      />
    ),

    table: ({ children, ...props }) => (
      <div
        className="my-10 overflow-x-auto rounded-xl"
        style={{
          border: "1px solid hsl(var(--border))",
          background: "hsl(var(--bg2))",
        }}
      >
        <table className="w-full border-collapse" {...props}>
          {children}
        </table>
      </div>
    ),

    thead: ({ children, ...props }) => (
      <thead style={{ background: "hsl(var(--bg2))" }} {...props}>
        {children}
      </thead>
    ),

    tbody: ({ children, ...props }) => <tbody {...props}>{children}</tbody>,

    th: ({ children, ...props }) => (
      <th
        className="px-6 py-4 text-left font-sans text-base font-semibold"
        style={{
          color: "hsl(var(--foreground))",
          borderBottom: "1px solid hsl(var(--border))",
          letterSpacing: "-0.01em",
        }}
        {...props}
      >
        {children}
      </th>
    ),

    td: ({ children, ...props }) => (
      <td
        className="px-6 py-4 align-top font-sans"
        style={{
          color: "hsl(var(--text2))",
          borderBottom: "1px solid hsl(var(--border))",
          fontSize: "1rem",
          lineHeight: 1.7,
        }}
        {...props}
      >
        {children}
      </td>
    ),

    strong: ({ children, ...props }) => (
      <strong
        style={{
          color: "hsl(var(--foreground))",
          fontWeight: 600,
        }}
        {...props}
      >
        {children}
      </strong>
    ),

    em: ({ children, ...props }) => (
      <em
        style={{
          color: "hsl(var(--foreground))",
        }}
        {...props}
      >
        {children}
      </em>
    ),
  };
}