// ========================================
// SUPABASE CONFIGURATION
// ========================================

const SUPABASE_URL = "https://bomvptydjddeohrznfsr.supabase.co";

const SUPABASE_KEY = "sb_publishable_MhhUXmmH7Ua1QWR-NyEoTw_gDrAtJq8";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// ========================================
// DOM ELEMENTS
// ========================================

const inventoryTable = document.getElementById("inventoryTable");

const addButton = document.getElementById("addButton");

const formContainer = document.getElementById("formContainer");

const formTitle = document.getElementById("formTitle");

const barangForm = document.getElementById("barangForm");

const cancelButton = document.getElementById("cancelButton");

const namaBarang = document.getElementById("namaBarang");

const kategoriBarang = document.getElementById("kategoriBarang");

const stokBarang = document.getElementById("stokBarang");

const hargaBarang = document.getElementById("hargaBarang");

// ========================================
// STATE
// ========================================

// null = mode CREATE
// number = mode UPDATE

let editingId = null;

// ========================================
// READ - LOAD BARANG
// ========================================

async function loadBarang() {
  const { data, error } = await supabaseClient
    .from("barang")
    .select("*")
    .order("id", {
      ascending: true,
    });

  if (error) {
    console.error("Gagal mengambil data:", error);

    return;
  }

  inventoryTable.innerHTML = "";

  data.forEach((barang) => {
    const row = document.createElement("tr");

    row.innerHTML = `

            <td>${barang.id}</td>

            <td>
                <strong>
                    ${barang.nama_barang}
                </strong>
            </td>

            <td>
                ${barang.kategori}
            </td>

            <td>
                ${barang.stok}
            </td>

            <td>
                Rp ${Number(barang.harga).toLocaleString("id-ID")}
            </td>

            <td>

                <button
                    onclick="editBarang(${barang.id})"
                >
                    Edit
                </button>

                <button
                    onclick="deleteBarang(${barang.id})"
                >
                    Hapus
                </button>

            </td>
        `;

    inventoryTable.appendChild(row);
  });
}

// ========================================
// CREATE - TAMBAH BARANG
// ========================================

async function createBarang() {
  const { data, error } = await supabaseClient
    .from("barang")
    .insert([
      {
        nama_barang: namaBarang.value,

        kategori: kategoriBarang.value,

        stok: Number(stokBarang.value),

        harga: Number(hargaBarang.value),
      },
    ])
    .select();

  if (error) {
    console.error("Gagal menambahkan barang:", error);

    alert("Gagal menambahkan barang.");

    return;
  }

  console.log("Barang berhasil ditambahkan:", data);

  alert("Barang berhasil ditambahkan!");

  closeForm();

  await loadBarang();
}

// ========================================
// UPDATE - EDIT BARANG
// ========================================

async function updateBarang() {
  const { data, error } = await supabaseClient
    .from("barang")
    .update({
      nama_barang: namaBarang.value,

      kategori: kategoriBarang.value,

      stok: Number(stokBarang.value),

      harga: Number(hargaBarang.value),
    })
    .eq("id", editingId)
    .select();

  if (error) {
    console.error("Gagal mengubah barang:", error);

    alert("Gagal mengubah barang.");

    return;
  }

  console.log("Barang berhasil diubah:", data);

  alert("Barang berhasil diubah!");

  closeForm();

  editingId = null;

  await loadBarang();
}

// ========================================
// EDIT - AMBIL DATA BARANG
// ========================================

async function editBarang(id) {
  editingId = id;

  formTitle.textContent = "Edit Barang";

  const { data, error } = await supabaseClient
    .from("barang")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("Gagal mengambil data barang:", error);

    alert("Gagal mengambil data barang.");

    return;
  }

  namaBarang.value = data.nama_barang;

  kategoriBarang.value = data.kategori;

  stokBarang.value = data.stok;

  hargaBarang.value = data.harga;

  formContainer.classList.add("active");
}

// ========================================
// DELETE - HAPUS BARANG
// ========================================

async function deleteBarang(id) {
  const konfirmasi = confirm("Apakah kamu yakin ingin menghapus barang ini?");

  if (!konfirmasi) {
    return;
  }

  const { error } = await supabaseClient.from("barang").delete().eq("id", id);

  if (error) {
    console.error("Gagal menghapus barang:", error);

    alert("Gagal menghapus barang.");

    return;
  }

  alert("Barang berhasil dihapus!");

  await loadBarang();
}

// ========================================
// FORM MANAGEMENT
// ========================================

function openCreateForm() {
  editingId = null;

  formTitle.textContent = "Tambah Barang";

  barangForm.reset();

  formContainer.classList.add("active");
}

function closeForm() {
  barangForm.reset();

  formContainer.classList.remove("active");
}

// ========================================
// EVENT LISTENERS
// ========================================

addButton.addEventListener("click", openCreateForm);

cancelButton.addEventListener("click", () => {
  editingId = null;

  closeForm();
});

barangForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (editingId === null) {
    createBarang();
  } else {
    updateBarang();
  }
});

// ========================================
// INITIALIZE APPLICATION
// ========================================

loadBarang();
