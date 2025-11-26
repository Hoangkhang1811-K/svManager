// ======================= CLASS ==========================
class SinhVien {
    constructor(masv, hoten, ngaysinh, ngaynhaphoc, gioitinh, lophoc, trangthai, diem = {}) {
        this.masv = masv;
        this.hoten = hoten;
        this.ngaysinh = ngaysinh;
        this.ngaynhaphoc = ngaynhaphoc;
        this.gioitinh = gioitinh;
        this.lophoc = lophoc;
        this.trangthai = trangthai;
        this.diem = diem;
    }

    getTuoi() {
        let ns = new Date(this.ngaysinh);
        let now = new Date();
        return now.getFullYear() - ns.getFullYear();
    }

    getDiemTB() {
        let sum = 0;
        let count = 0;
        for (let mon in this.diem) {
            sum += this.diem[mon];
            count++;
        }
        if (count === 0) return 0;
        return (sum / count).toFixed(2);
    }
}

// ==================== LOCAL STORAGE =====================
function getData() {
    return JSON.parse(localStorage.getItem("students") || "[]");
}

function saveData(arr) {
    localStorage.setItem("students", JSON.stringify(arr));
}

// ======================= THÊM / SỬA ======================
function themSinhVien() {
    let masv = document.getElementById("masv").value;
    let hoten = document.getElementById("hoten").value;
    let ns = document.getElementById("ngaysinh").value;
    let nhh = document.getElementById("ngaynhaphoc").value;
    let gt = document.getElementById("gioitinh").value;
    let lop = document.getElementById("lophoc").value;
    let tt = document.getElementById("trangthai").value;

    if (!masv || !hoten) {
        alert("Vui lòng nhập đủ mã sinh viên và họ tên!");
        return;
    }

    let ds = getData();
    let found = false;

    for (let i = 0; i < ds.length; i++) {
        if (ds[i].masv === masv) {
            // cập nhật
            ds[i] = new SinhVien(masv, hoten, ns, nhh, gt, lop, tt, ds[i].diem);
            found = true;
            break;
        }
    }

    if (!found) {
        // thêm mới
        ds.push(new SinhVien(masv, hoten, ns, nhh, gt, lop, tt));
        alert("Thêm sinh viên thành công!");
    }

    saveData(ds);
    hienThi();
}

// ======================== XOÁ ============================
function xoaSV(masv) {
    if (!confirm("Bạn có chắc chắn muốn xoá sinh viên này?")) return;

    let ds = getData();
    for (let i = 0; i < ds.length; i++) {
        if (ds[i].masv === masv) {
            ds.splice(i, 1);
            break;
        }
    }
    saveData(ds);
    hienThi();
}

// ====================== XEM CHI TIẾT ======================
function xemChiTiet(masv) {
    let ds = getData();
    for (let sv of ds) {
        if (sv.masv === masv) {
            let html = `
                <b>Mã SV:</b> ${sv.masv}<br>
                <b>Họ tên:</b> ${sv.hoten}<br>
                <b>Môn học & Điểm:</b><br><ul>
            `;
            for (let mon in sv.diem) {
                html += `<li>${mon}: ${sv.diem[mon]}</li>`;
            }
            html += "</ul>";
            document.getElementById("detailBox").innerHTML = html;
        }
    }
}

// ====================== HIỂN THỊ ==========================
function hienThi(list = null) {
    let ds = list || getData();
    let tbody = document.getElementById("tbody");
    tbody.innerHTML = "";

    for (let sv of ds) {
        let svObj = new SinhVien(sv.masv, sv.hoten, sv.ngaysinh, sv.ngaynhaphoc,
            sv.gioitinh, sv.lophoc, sv.trangthai, sv.diem);

        tbody.innerHTML += `
            <tr class="clickable" onclick="xemChiTiet('${sv.masv}')">
                <td>${sv.masv}</td>
                <td>${sv.hoten}</td>
                <td>${svObj.getTuoi()}</td>
                <td>${sv.lophoc}</td>
                <td>${sv.trangthai}</td>
                <td>${svObj.getDiemTB()}</td>
                <td>
                    <button onclick="event.stopPropagation(); loadForm('${sv.masv}')">Sửa</button>
                    <button onclick="event.stopPropagation(); xoaSV('${sv.masv}')">Xoá</button>
                </td>
            </tr>
        `;
    }

    document.getElementById("soLuong").innerText = ds.length;
}

// ======================= LOAD FORM SỬA =======================
function loadForm(masv) {
    let ds = getData();
    for (let sv of ds) {
        if (sv.masv === masv) {
            document.getElementById("masv").value = sv.masv;
            document.getElementById("hoten").value = sv.hoten;
            document.getElementById("ngaysinh").value = sv.ngaysinh;
            document.getElementById("ngaynhaphoc").value = sv.ngaynhaphoc;
            document.getElementById("gioitinh").value = sv.gioitinh;
            document.getElementById("lophoc").value = sv.lophoc;
            document.getElementById("trangthai").value = sv.trangthai;
        }
    }
}

// ======================== NHẬP ĐIỂM =========================
function nhapDiem() {
    let masv = document.getElementById("d_masv").value;
    let mon = document.getElementById("d_mon").value;
    let diem = Number(document.getElementById("d_diem").value);

    let ds = getData();

    for (let sv of ds) {
        if (sv.masv === masv) {
            sv.diem[mon] = diem;
        }
    }

    saveData(ds);
    hienThi();
}

// ======================= TÌM KIẾM ==========================
function timKiem() {
    let key = document.getElementById("searchName").value.toLowerCase();
    let ds = getData();
    let kq = [];

    for (let sv of ds) {
        if (sv.hoten.toLowerCase().includes(key)) kq.push(sv);
    }

    hienThi(kq);
}

// ======================= LỌC MÃ SV =========================
function locTheoMa() {
    let key = document.getElementById("f_masv").value;
    let ds = getData();
    let kq = [];

    for (let sv of ds) if (sv.masv === key) kq.push(sv);

    hienThi(kq);
}



// ======================= LỌC TRẠNG THÁI ====================
function locTheoTrangThai() {
    let tt = document.getElementById("f_trangthai").value;
    let ds = getData();
    let kq = [];

    if (tt === "") { hienThi(); return; }

    for (let sv of ds) if (sv.trangthai === tt) kq.push(sv);

    hienThi(kq);
}

// ======================= LỌC LỚP ==========================
function locTheoLop() {
    let lop = document.getElementById("f_lop").value.toLowerCase();
    let ds = getData();
    let kq = [];

    for (let sv of ds) if (sv.lophoc.toLowerCase() === lop) kq.push(sv);

    hienThi(kq);
}
