/* ==========================================================================
   course-card.js  -  Weblink Computers
   One course card (Home, Courses page, related courses on the course page).
   Only the "View Details →" line is a link (to course.html?course=<slug>); the card itself is not clickable.
   Data: a course from coursesData.courses; labels from coursesData.labels.
   Global: courseCard
   ========================================================================== */

const courseCard = {

  /* Card = course picture, then the course name, then the "View Details →" link.
     Icon, offer badge, price, category tags and "Contact for fees" are no longer shown on the card
     (price and offer are still used on the course detail page). */
  build(course) {
    return dom.create("article", { class: "courseCard" }, [
      dom.create("div", { class: "courseCardTop" }, [courseCard.buildVisual(course)]),
      dom.create("h3", { class: "courseName", text: course.name }),
      dom.create("div", { class: "courseMoreWrap" }, [
        dom.link(router.courseHref(course.id), { class: "courseMore", text: coursesData.labels.viewDetails })
      ])
    ]);
  },

  /* Course picture from "image"; when it is empty or the file is missing, a neutral tile with the logo is shown. */
  buildVisual(course) {
    if (!course.image) return courseCard.buildPlaceholder();
    const img = dom.create("img", { class: "courseImage", src: course.image, alt: course.name, loading: "lazy" });
    img.addEventListener("error", () => img.replaceWith(courseCard.buildPlaceholder()), { once: true });
    return img;
  },

  buildPlaceholder() {
    return dom.create("div", { class: "courseImagePlaceholder", "aria-hidden": "true" }, [
      dom.create("img", { class: "courseImagePlaceholderLogo", src: siteConfig.logo.src, alt: "" })
    ]);
  },

  formatFee(amount) {
    const labels = coursesData.labels;
    return labels.currency + " " + dom.formatAmount(amount) + labels.feeSuffix;
  }
};
