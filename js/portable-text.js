
"use strict";

/**
 * Render formatted text inside a Portable Text block.
 */
function renderPortableTextSpans(block, element) {
  const markDefs = block.markDefs || [];

  (block.children || []).forEach((span) => {
    if (span._type !== "span") return;

    let node = document.createTextNode(span.text || "");

    (span.marks || []).forEach((mark) => {
      let wrapper;

      switch (mark) {
        case "strong":
          wrapper = document.createElement("strong");
          break;

        case "em":
          wrapper = document.createElement("em");
          break;

        case "underline":
          wrapper = document.createElement("u");
          break;

        case "strike-through":
          wrapper = document.createElement("s");
          break;

        case "code":
          wrapper = document.createElement("code");
          break;

        default: {
          const definition = markDefs.find(
            (item) => item._key === mark
          );

          if (
            definition?._type === "link" &&
            typeof definition.href === "string" &&
            definition.href.trim()
          ) {
            try {
              const url = new URL(
                definition.href,
                window.location.origin
              );

              const allowedProtocols = [
                "https:",
                "http:",
                "mailto:",
                "tel:"
              ];

              if (allowedProtocols.includes(url.protocol)) {
                wrapper = document.createElement("a");
                wrapper.href = url.href;
              }
            } catch {
              // Ignore invalid links.
            }
          }
        }
      }

      if (wrapper) {
        wrapper.append(node);
        node = wrapper;
      }
    });

    element.append(node);
  });
}


/**
 * Convert Portable Text blocks into DOM elements.
 */
function renderPortableText(blocks, container) {
  container.replaceChildren();

  if (!Array.isArray(blocks)) return;

  const headingStyles = {
    h1: "h3",
    h2: "h3",
    h3: "h3",
    h4: "h5",
    h5: "h6",
    h6: "h6",
    blockquote: "blockquote"
  };

  let currentList = null;
  let currentListType = null;

  blocks.forEach((block) => {
    if (block._type !== "block") {
      currentList = null;
      currentListType = null;
      return;
    }

    // Render bullet and numbered lists.
    if (block.listItem) {
      const listType =
        block.listItem === "number" ? "ol" : "ul";

      if (!currentList || currentListType !== listType) {
        currentList = document.createElement(listType);
        currentListType = listType;

        container.append(currentList);
      }

      const listItem = document.createElement("li");

      renderPortableTextSpans(block, listItem);

      currentList.append(listItem);

      return;
    }

    currentList = null;
    currentListType = null;

    // Render paragraphs, headings and quotations.
    const tag = Object.hasOwn(headingStyles, block.style)
    ? headingStyles[block.style]
    : "p";

    const element = document.createElement(tag);

    renderPortableTextSpans(block, element);

    container.append(element);
  });
}
