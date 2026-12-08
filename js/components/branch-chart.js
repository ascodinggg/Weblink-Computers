/* ==========================================================================
   branch-chart.js  -  Weblink Computers
   Tree chart of the branches: "5 Branches" -> area (Bhayandar West / East) -> one chip per branch.
   The areas and chips are made from branchesData (no area is written here). Clicking a chip calls
   onSelect(branch) and marks it active.
   Data: branchesData (branches.js), branchesPageData.chart (branches-page.js).   Global: branchChart
   ========================================================================== */

const branchChart = {

  /* The branches grouped by their area, in the order the areas first appear. */
  groups(branches) {
    const groups = [];
    branches.forEach((branch) => {
      let group = groups.find((item) => item.area === branch.area);
      if (!group) { group = { area: branch.area, branches: [] }; groups.push(group); }
      group.branches.push(branch);
    });
    return groups;
  },

  buildChip(branch, number, onSelect) {
    return dom.create("button", {
      class: "chartChip", type: "button", "aria-pressed": "false", dataset: { branchId: String(branch.id) }, on: { click: () => onSelect(branch) }
    }, [
      dom.create("span", { class: "chartChipNum", "aria-hidden": "true", text: String(number) }),
      dom.create("span", { text: branch.chipName || branch.shortName })
    ]);
  },

  /* Returns { element, select(branchId) }. */
  build(branches, data, onSelect) {
    const root = dom.create("nav", { class: "branchChart", "aria-label": data.ariaLabel }, dom.create("ul", {}, dom.create("li", {}, [
      dom.create("span", { class: "chartRoot" }, [dom.create("b", { text: String(branches.length) }), " " + data.rootLabel]),
      dom.create("ul", {}, branchChart.groups(branches).map((group) => dom.create("li", {}, [
        dom.create("span", { class: "chartGroup" }, [
          group.area,
          dom.create("small", { text: dom.fill(data.groupLabel, { count: group.branches.length }) })
        ]),
        dom.create("ul", {}, group.branches.map((branch) =>
          dom.create("li", {}, branchChart.buildChip(branch, branches.indexOf(branch) + 1, onSelect))))
      ])))
    ])));

    return {
      element: root,
      select(branchId) {
        dom.findAll(".chartChip", root).forEach((chip) => {
          const active = chip.dataset.branchId === String(branchId);
          chip.classList.toggle("isActive", active);
          chip.setAttribute("aria-pressed", String(active));
        });
      }
    };
  }
};
