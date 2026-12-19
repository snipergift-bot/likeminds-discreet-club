async function loadPageContent() {
  const page = document.body.dataset.page;
  if (!page) return;

  try {
    const response = await fetch(`content/${page}.json`);
    if (!response.ok) throw new Error("Content not found");

    const data = await response.json();

    document.querySelectorAll("[data-content]").forEach(element => {
      const key = element.dataset.content;
      if (data[key] !== undefined) {
        element.textContent = data[key];
      }
    });

    document.querySelectorAll("[data-content-list]").forEach(element => {
      const key = element.dataset.contentList;
      if (Array.isArray(data[key])) {
        element.replaceChildren(
          ...data[key].map(item => {
            const li = document.createElement("li");
            li.textContent = item;
            return li;
          })
        );
      }
    });

    document.querySelectorAll("[data-content-image]").forEach(element => {
      const key = element.dataset.contentImage;
      if (data[key]) {
        element.src = data[key];
        element.hidden = false;
      }
    });
  } catch (error) {
    console.error("Page content could not be loaded:", error);
  }
}

loadPageContent();
