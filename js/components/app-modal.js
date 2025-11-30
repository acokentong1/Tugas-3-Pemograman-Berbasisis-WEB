Vue.component("app-modal", {
  template: "#tpl-app-modal",
  data: function () {
    return { visible: false, title: "", body: "" };
  },
  methods: {
    open: function (options) {
      this.title = options.title || "";
      this.body = options.body || "";
      this.visible = true;
    },
    close: function () {
      this.visible = false;
    },
  },
});
