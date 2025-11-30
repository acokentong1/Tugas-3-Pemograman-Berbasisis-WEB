Vue.component("do-tracking", {
  template: "#tpl-do-tracking",
  props: ["trackingData", "upbjjList"],
  data: function () {
    return {
      query: "",
      results: JSON.parse(JSON.stringify(this.trackingData || [])),
    };
  },
  methods: {
    search: function () {
      var q = this.query.trim().toLowerCase();
      if (!q) {
        this.results = JSON.parse(JSON.stringify(this.trackingData || []));
        return;
      }
      this.results = (this.trackingData || []).filter((item) => {
        var key = Object.keys(item)[0];
        var obj = item[key];
        return (
          (key && key.toLowerCase().includes(q)) ||
          (obj.nim && obj.nim.toLowerCase().includes(q))
        );
      });
    },
    clear: function () {
      this.query = "";
      this.search();
    },
    formatDate: function (d) {
      if (!d) return "";
      try {
        var dt = new Date(d);
        return dt.toLocaleDateString("id-ID", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        });
      } catch (e) {
        return d;
      }
    },
    addDummyDO: function () {
      // simple add to result for demo
      var nomor = "DO" + new Date().getFullYear() + "-999";
      var ob = {};
      ob[nomor] = {
        nim: "000111222",
        nama: "Dummy",
        status: "Dibuat",
        ekspedisi: "REG",
        tanggalKirim: new Date().toISOString().slice(0, 10),
        paket: "",
        total: 0,
        perjalanan: [
          {
            waktu: new Date().toISOString().slice(0, 19).replace("T", " "),
            keterangan: "DO dibuat",
          },
        ],
      };
      this.results.unshift(ob);
    },
  },
  watch: {
    trackingData: function (n) {
      this.results = JSON.parse(JSON.stringify(n || []));
    },
  },
});
