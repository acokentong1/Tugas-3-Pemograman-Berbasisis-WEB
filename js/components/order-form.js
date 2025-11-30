Vue.component("order-form", {
  template: "#tpl-order-form",
  props: ["paketList", "pengirimanList"],
  data: function () {
    return {
      nim: "",
      nama: "",
      ekspedisi: "",
      selectedPaket: "",
      tanggalKirimRaw: "",
      message: "",
    };
  },
  computed: {
    paketDetail: function () {
      return this.paketList.find((p) => p.kode === this.selectedPaket) || null;
    },
  },
  methods: {
    formatCurrency: function (v) {
      if (!v) return "";
      return v.toLocaleString("id-ID");
    },
    createDO: function () {
      if (!this.nim || !this.nama || !this.selectedPaket || !this.ekspedisi) {
        this.message = "Isi semua field yang diperlukan.";
        return;
      }
      var seq = Math.floor(Math.random() * 900) + 100; // simple sequence
      var nomor = "DO" + new Date().getFullYear() + "-" + seq;
      var total =
        this.paketDetail && this.paketDetail.harga ? this.paketDetail.harga : 0;
      var tanggalKirim =
        this.tanggalKirimRaw || new Date().toISOString().slice(0, 10);
      var payload = {
        nomor: nomor,
        nim: this.nim,
        nama: this.nama,
        ekspedisi: this.ekspedisi,
        tanggalKirim: tanggalKirim,
        paket: this.selectedPaket,
        total: total,
        status: "Dibuat",
        perjalanan: [],
      };
      ApiService.addDO(payload).then(() => {
        this.message = "DO berhasil dibuat: " + nomor;
        this.nim = "";
        this.nama = "";
        this.ekspedisi = "";
        this.selectedPaket = "";
        this.tanggalKirimRaw = "";
        this.$emit("create-do", payload);
      });
    },
  },
});
