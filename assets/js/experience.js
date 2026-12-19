(() => {
  "use strict";
  const SUPABASE_URL = "https://psgfbpxfygzsezkdsksg.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_LGEvR4F880hzNuzsFjYa9Q_ht8btzTy";

  document.addEventListener("DOMContentLoaded", async () => {
    const timeline = document.getElementById("experience-timeline");
    const status = document.getElementById("dynamic-experience-status");
    if (!timeline || !window.supabase) return;

    try {
      const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
      const { data, error } = await client.from("portfolio_content")
        .select("title, slug, description, content, image_url, sort_order")
        .eq("content_type", "experience")
        .eq("is_published", true)
        .order("sort_order", { ascending: true });

      if (error) throw error;

      (data || []).forEach((item) => {
        const card = document.createElement("article");
        card.className = "timeline-item";
        const box = document.createElement("div");
        box.className = "experience-card-link-inner";
        const info = item.content && typeof item.content === "object" ? item.content : {};
        const period = [info.start_date || info.startDate || info.period || "", info.end_date || info.endDate || ""].filter(Boolean).join(" – ");

        if (period) {
          const date = document.createElement("span");
          date.className = "tag";
          date.textContent = period;
          box.appendChild(date);
        }

        const title = document.createElement("h3");
        title.textContent = item.title || "Experience";
        box.appendChild(title);

        const company = info.company || info.organization || info.employer || "";
        const role = info.role && info.role !== item.title ? info.role : "";
        if (role || company) {
          const line = document.createElement("b");
          line.textContent = [role, company].filter(Boolean).join(" · ");
          box.appendChild(line);
        }

        if (item.description) {
          const desc = document.createElement("p");
          desc.textContent = item.description;
          box.appendChild(desc);
        }

        if (item.image_url) {
          const img = document.createElement("img");
          img.src = item.image_url;
          img.alt = (item.title || "Experience") + " image";
          img.loading = "lazy";
          img.style.maxWidth = "100%";
          img.style.height = "auto";
          box.appendChild(img);
        }

        if (item.slug) {
          const link = document.createElement("a");
          link.className = "experience-open";
          link.href = "experience-details/" + encodeURIComponent(item.slug) + ".html";
          link.textContent = "View Experience Details →";
          box.appendChild(link);
        }

        card.appendChild(box);
        timeline.appendChild(card);
      });
      if (status) status.textContent = "";
    } catch (err) {
      console.error("Could not load published experience:", err);
      if (status) status.textContent = "Additional experience records are temporarily unavailable. Existing experience details are still shown.";
    }
  });
})();