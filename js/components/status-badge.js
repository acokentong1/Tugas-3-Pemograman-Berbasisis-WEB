Vue.component("status-badge", {
  template: "#tpl-status-badge",
  props: ["qty", "safety"],
  computed: {
    label() {
      if (this.qty === 0) return "Kosong";
      if (this.qty < this.safety) return "Menipis";
      return "Aman";
    },
    badgeClass() {
      if (this.qty === 0) return "badge-empty";
      if (this.qty < this.safety) return "badge-warn";
      return "badge-safe";
    },
    icon() {
      if (this.qty === 0) return "fa fa-times-circle";
      if (this.qty < this.safety) return "fa fa-exclamation-triangle";
      return "fa fa-check-circle";
    },
  },
});
