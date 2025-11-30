new Vue({
  el: "#app",
  data: {
    tab: "stok",
    data: {
      upbjjList: [],
      kategoriList: [],
      paket: [],
      stok: [],
      tracking: [],
      pengirimanList: [],
    },
  },
  created: function () {
    ApiService.loadData()
      .then((d) => {
        this.data.upbjjList = d.upbjjList;
        this.data.kategoriList = d.kategoriList;
        this.data.paket = d.paket;
        this.data.stok = d.stok;
        this.data.tracking = d.tracking;
        this.data.pengirimanList = d.pengirimanList;
      })
      .catch((err) => {
        console.error("load error", err);
        alert(
          "Gagal memuat data. Pastikan file data/dataBahanAjar.json tersedia."
        );
      });
  },
  methods: {
    handleSaveStock: function (newStocks) {
      // update local copy
      this.data.stok = newStocks;
    },
    handleCreateDO: function (doObj) {
      // add to tracking list
      this.data.tracking = this.data.tracking || [];
      var o = {};
      o[doObj.nomor] = doObj;
      this.data.tracking.push(o);
      // show modal
      this.$refs.globalModal.open({
        title: "DO Dibuat",
        body: "Nomor DO: <strong>" + doObj.nomor + "</strong>",
      });
    },
  },
});
