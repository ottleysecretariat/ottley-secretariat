(function () {
  'use strict';

  var CFG = window.OTTLEY_CONFIG || {};
  var KEY_SESSION = 'ottley.session';
  var KEY_LANG = 'ottley.lang';

  var I18N = {
    id: {
      login_title: 'Selamat datang kembali.',
      login_sub: 'Jadwal, surat, dan catatan Office of Noel Ottley ada di sini. Masuk dengan akun Google yang terdaftar.',
      login_note: 'Hanya untuk akun yang terdaftar.',
      signing_in: 'Memeriksa akun...',
      conn_title: 'Kondisi sistem',
      conn_sub: 'Pemeriksaan sistem.',
      btn_refresh: 'Segarkan',
      agenda_title: 'Agenda',
      agenda_sub: 'Tujuh hari ke depan.',
      agenda_empty: 'Seminggu ini masih kosong. Waktu yang bagus untuk bernapas.',
      hello_pagi: 'Selamat pagi', hello_siang: 'Selamat siang', hello_sore: 'Selamat sore', hello_malam: 'Selamat malam',
      sum_zero: 'Tidak ada agenda hari ini.', sum_one: 'Ada satu agenda hari ini.', sum_n: 'Ada {n} agenda hari ini.',
      surat_title: 'Riwayat surat',
      surat_sub: 'Lima belas surat terakhir.',
      surat_empty: 'Belum ada surat yang keluar.',
      today: 'Hari ini', tomorrow: 'Besok', allday: 'Seharian', draft: 'Draf', guests_n: '{n} undangan',
      maps: 'Peta', to_: 'Kepada', cc_: 'Cc', att_: 'Lampiran', by_: 'oleh', sent: 'Terkirim',
      loading: 'Memuat...',
      tab_home: 'Beranda', tab_jadwal: 'Jadwal', tab_surat: 'Surat', tab_catatan: 'Catatan',
      jadwal_title: 'Jadwal', jadwal_sub: 'Semua yang tercatat di sini ikut masuk ke Google Calendar.',
      j_add: 'Tambah jadwal', scope_upcoming: 'Mendatang', scope_past: 'Lalu', scope_cancelled: 'Dibatalkan',
      j_empty_upcoming: 'Belum ada jadwal mendatang. Tekan "Tambah jadwal" untuk mulai.', j_empty_past: 'Tidak ada jadwal yang sudah lewat.', j_empty_cancelled: 'Tidak ada jadwal yang dibatalkan.',
      j_edit: 'Ubah', j_cancel: 'Batalkan', j_restore: 'Aktifkan lagi', j_confirm_cancel: 'Batalkan jadwal "{t}"? Event di Google Calendar ikut dihapus.',
      j_fix: 'Perlu diperbaiki: ', j_more: 'Menampilkan 200 dari {n} jadwal.', j_sync_err: 'Tersimpan di Sheet, tapi sinkron ke Calendar bermasalah: ',
      j_saved: 'Tersimpan.', j_new: 'Jadwal baru', j_edit_title: 'Ubah jadwal',
      f_title: 'Judul', f_date: 'Tanggal', f_start: 'Mulai', f_end: 'Selesai', f_time_hint: 'Kosongkan jam mulai untuk acara seharian.',
      f_loc: 'Lokasi / tautan', f_maps: 'Tautan Google Maps (opsional)', f_guests: 'Undang (email, pisahkan koma)', f_rem: 'Pengingat (maks. 5)',
      f_rem_none: 'Tanpa pengingat', f_notes: 'Catatan', f_status: 'Status',
      st_Aktif: 'Aktif', st_Draf: 'Draf', st_Batal: 'Batal',
      btn_save: 'Simpan', btn_close: 'Tutup', saving: 'Menyimpan...',
      u_min: 'menit', u_hour: 'jam', u_day: 'hari', u_week: 'minggu',
      v_title: 'Judul belum diisi.', v_date: 'Tanggal belum dipilih.',
      catatan_title: 'Catatan', catatan_sub: 'Tempat menaruh apa pun yang tidak boleh terlupa.', n_add: 'Tulis catatan',
      n_search: 'Cari', n_all: 'Semua', n_empty: 'Belum ada catatan. Tulis yang pertama.', n_none: 'Tidak ada catatan yang cocok.',
      n_f_title: 'Judul (opsional)', n_f_body: 'Isi', n_f_tags: 'Tag (pisahkan koma)', n_new: 'Catatan baru', n_edit_t: 'Ubah catatan',
      n_edit: 'Ubah', n_del: 'Hapus', n_more: 'Selengkapnya', n_less: 'Ringkas', n_del_confirm: 'Hapus catatan ini? Tidak bisa dibatalkan.', n_saved: 'Catatan tersimpan.', n_deleted: 'Catatan dihapus.',
      v_note: 'Catatan masih kosong.',
      surat_page_sub: 'Surat yang sudah keluar, dan tempat menulis yang baru.', s_write: 'Tulis surat', s_back: '\u2190 Riwayat surat',
      sh_empty: 'Belum ada surat yang keluar. Tekan "Tulis surat" untuk mulai.',
      d_mail: 'Tulis surat untuk jadwal ini', d_loc: 'Lokasi', d_guests: 'Undangan', d_rem: 'Pengingat', d_notes: 'Catatan', d_sync: 'Kalender', d_before: 'sebelumnya', d_no_rem: 'Tanpa pengingat', d_none: '-',
      v_to: 'Kepada', v_cc: 'Cc', v_by: 'Dikirim oleh', v_lang: 'Bahasa', v_tpl: 'Template', v_att: 'Lampiran',
      s_upload: 'Lampiran dari perangkat ini (maks. {mb} MB per file)', s_pick: 'Pilih file', s_drop: 'atau tarik file ke sini',
      s_up_busy: 'mengunggah...', s_up_big: 'Lebih dari {mb} MB.', s_up_type: 'Jenis file diblokir Gmail.', s_up_x: 'Hapus',
      tab_kelas: 'Kelas', kelas_title: 'Kelas', kelas_sub: 'Jadwal kuliah per semester. Pindah hari atau ganti online/offline tinggal satu tombol.', k_add: 'Tambah mata kuliah',
      k_new: 'Mata kuliah baru', k_f_name: 'Nama mata kuliah', k_f_lect: 'Dosen', k_f_room: 'Ruang', k_f_mode: 'Mode', k_offline: 'Offline', k_online: 'Online',
      k_f_remind: 'Pengingat (menit sebelum)', k_noremind: 'Tanpa pengingat', k_f_slots: 'Hari & jam kuliah', k_f_day: 'Hari', k_addslot: '+ Tambah hari lain',
      k_f_from: 'Mulai tanggal', k_f_to: 'Sampai tanggal', k_f_skip: 'Libur & ujian (dilewati)', k_skip_hint: 'Dari Kalender Akademik 2026/2027. Hilangkan centang kalau tetap ada kelas.',
      k_f_notes: 'Catatan (opsional)', k_count: '{n} pertemuan akan dibuat (ketuk ✕ untuk melewatkan satu tanggal)', k_count0: 'Belum ada pertemuan. Pilih hari, jam, dan periode.', k_rm: 'Hapus',
      k_makeup: 'Make-up Class', k_m_date: 'Tanggal baru', k_m_moved: 'Pindahkan ke tanggal/jam baru', k_m_msg: 'Pesan untuk dibagikan', k_copy: 'Salin pesan', k_copied: 'Pesan disalin.',
      k_none: 'Belum ada mata kuliah. Ketuk "Tambah mata kuliah".', k_next: 'Berikutnya', k_left: '{n} pertemuan lagi', k_done: 'Tidak ada pertemuan mendatang.', k_sessions: 'Lihat pertemuan', k_hide: 'Sembunyikan',
      k_stop: 'Hentikan', k_stop_confirm: 'Batalkan semua pertemuan {x} dari hari ini ke depan?', k_to_online: 'Jadikan online', k_to_offline: 'Jadikan offline', k_at: 'pukul',
      k_saving: 'Menyimpan...', k_saving_long: 'Menyimpan dan memasukkan ke Google Calendar. Bisa sampai 1 menit, jangan ditutup.', k_saved: '{n} pertemuan tersimpan.', k_made: 'Make-up tersimpan.', k_changed: 'Mode diubah.', k_stopped: 'Mata kuliah dihentikan.',
      k_sync_err: 'Tersimpan di Sheet, tapi sinkron ke Google Calendar belum selesai. Akan dilanjutkan otomatis.',
      k_v_name: 'Nama mata kuliah belum diisi.', k_v_slots: 'Isi jam mulai untuk setiap hari kuliah.', k_v_none: 'Tidak ada tanggal yang cocok. Cek hari dan periode.', k_v_when: 'Isi tanggal dan jam baru.', k_v_end: 'Jam selesai harus setelah jam mulai.',
      k_where_on: 'secara online', k_where_room: 'di ruang {r}', k_where_off: 'secara offline',
      k_msg_move: 'Halo, info perubahan jadwal: kelas {n} yang semula {a} dipindah (Make-up Class) menjadi {b}, {w}. Terima kasih.',
      k_msg_mode: 'Halo, info perubahan: kelas {n} pada {a} dilaksanakan {w}. Terima kasih.',
      tab_mc: 'MC & Moderator', mc_title: 'MC & Moderator', mc_sub: 'Jadwal acara, latihan, dan grand rehearsal. Semuanya bisa lebih dari satu kali dan otomatis masuk kalender.', mc_add: 'Tambah acara', mc_new: 'Acara MC / Moderator baru', mc_edit: 'Ubah acara MC / Moderator', mc_f_event: 'Nama event', mc_f_role: 'Peran', mc_f_org: 'Penyelenggara', mc_f_loc: 'Lokasi acara', mc_s_acara: 'Jadwal acara (hari H)', mc_s_latihan: 'Jadwal latihan', mc_s_gr: 'Grand rehearsal', mc_add_row: '+ Tambah jadwal', mc_f_contact: 'Kontak panitia', mc_f_dress: 'Dress code', mc_f_script: 'Link naskah / rundown', mc_row_loc: 'Lokasi (kosong = sama dengan acara)', mc_row_maps: 'Link Maps (opsional)', mc_none: 'Belum ada acara di sini.', mc_info: 'Akan dibuat {n} jadwal di kalender.', mc_saved: '{n} jadwal MC dibuat.', mc_cancel: 'Batalkan', mc_cancel_ask: 'Batalkan "{x}"? Semua jadwalnya (acara, latihan, grand rehearsal) ikut dibatalkan. Alasan (opsional):', mc_cancelled: 'Acara dibatalkan.', mc_v_event: 'Isi nama event.', mc_v_acara: 'Isi minimal satu jadwal acara lengkap dengan tanggal dan jam mulai.', mc_v_row: 'Setiap jadwal perlu tanggal dan jam mulai.', mc_wa: 'WhatsApp', mc_script: 'Naskah', mc_by: 'Penyelenggara', mc_sec_acara: 'Acara', mc_sec_latihan: 'Latihan', mc_sec_gr: 'Grand rehearsal', mc_dress: 'Dress code',
      tab_amb: 'Student Ambassador', amb_title: 'Student Ambassador', amb_sub: 'Penugasan ke sekolah: packing H-1, jadwal kegiatan, dan pengingat PUIS jam 18:00 dibuat otomatis.', a_add: 'Tambah penugasan',
      a_new: 'Penugasan baru', a_edit: 'Ubah penugasan', a_f_school: 'Nama sekolah', a_f_city: 'Kota / daerah', a_f_type: 'Jenis tujuan', a_in: 'Dalam kota (Jabodetabek)', a_out: 'Luar kota', a_in_s: 'Dalam kota', a_out_s: 'Luar kota',
      a_type_hint: 'Otomatis dari kota. Jabodetabek = dalam kota, selain itu luar kota (bisa lebih dari 1 hari).', a_f_maps: 'Link Google Maps sekolah (opsional)', a_f_purpose: 'Kegiatan (Purpose)', a_p_pres: 'Presentasi', a_p_both: 'Edufair & Presentasi', a_p_other: 'Lainnya (isi sendiri)', a_f_assign: 'Ditugaskan oleh (Assign By)',
      a_f_from: 'Tanggal', a_f_to: 'Sampai tanggal', a_f_partners: 'Partner', a_addp: '+ Tambah partner', a_pname: 'Nama', a_pphone: 'No. WhatsApp', a_f_lodge: 'Penginapan', a_l_name: 'Nama penginapan', a_l_addr: 'Alamat penginapan', a_l_maps: 'Link Google Maps penginapan',
      a_info: 'Akan dibuat {n} jadwal: packing H-1 di Ruang Marketing, kegiatan {d} hari, dan pengingat PUIS jam 18:00 tiap hari kegiatan.', a_none: 'Belum ada penugasan di sini.', a_puis: 'Salin isian PUIS', a_cancel: 'Batalkan',
      a_cancel_ask: 'Batalkan penugasan ke {x}? Tulis alasan (boleh kosong):', a_saved: '{n} jadwal dibuat.', a_cancelled: 'Penugasan dibatalkan.', a_lodging: 'Penginapan', a_maps: 'Buka Maps', a_by: 'Ditugaskan oleh', a_copied: 'Isian PUIS disalin.',
      a_badge_cx: 'Dibatalkan', a_reason: 'Alasan', a_v_school: 'Nama sekolah belum diisi.', a_v_date: 'Pilih tanggal kegiatan.', a_v_start: 'Isi jam mulai (dipakai untuk isian PUIS).', a_v_to: 'Tanggal selesai harus sama atau setelah tanggal mulai.', t_sync_warn: 'Tersimpan di Sheet, tapi sinkron ke Google Calendar belum selesai. Akan dilanjutkan otomatis.',
      k_l_ranges: 'Tanggal (bisa lebih dari satu rentang)', k_l_addr: '+ Tambah rentang tanggal', k_l_v_order: 'Tanggal akhir harus sama atau setelah tanggal mulai.',
      k_libur: 'Kelola libur', k_libur_t: 'Libur & semester', k_libur_sub: 'Dipakai saat membuat jadwal kelas. Ganti semester: tambahkan tanggal baru di sini.', k_l_label: 'Keterangan', k_l_to: 'Sampai tanggal', k_l_kind: 'Jenis',
      kind_libur: 'Libur', kind_ujian: 'Ujian', kind_sem_break: 'Libur semester', kind_semester: 'Periode semester', k_l_skip: 'Kelas dilewati', k_l_new: 'Baru', k_l_add_t: 'Tambah', k_l_edit_t: 'Ubah',
      k_l_skip_yes: 'dilewati', k_l_skip_no: 'tetap masuk', k_clash_t: 'Cek jadwal yang bentrok libur', k_clash_sub: 'Mencari pertemuan kelas mendatang yang jatuh di tanggal libur.', k_clash_btn: 'Cek sekarang', k_clash_none: 'Tidak ada pertemuan yang bentrok libur.',
      k_clash_cancel: 'Batalkan {n} pertemuan ini', k_clash_done: '{n} pertemuan dibatalkan.', k_l_saved: 'Tersimpan.', k_l_deleted: 'Dihapus.', k_l_del_confirm: 'Hapus "{x}"?', k_l_v: 'Isi keterangan dan tanggal mulai.', k_edit: 'Ubah', k_del: 'Hapus',
      k_att_t: 'Kehadiran', k_att_status: 'Status', k_att_reason: 'Keterangan (opsional)', k_att_present: 'Tandai hadir', att_absent: 'Absent', att_sakit: 'Sakit', att_izin: 'Izin', k_att_btn: 'Tidak hadir', k_att_edit: 'Ubah kehadiran', k_att_saved: 'Kehadiran disimpan.',
      k_l_ranges: 'Rentang tanggal', k_l_addr: '+ Tambah rentang tanggal', k_edit_t: 'Ubah mata kuliah', k_edit_hint: 'Perubahan berlaku untuk pertemuan dari hari ini ke depan. Pertemuan yang sudah dipindah atau diubah mode-nya tetap.', k_updated: '{n} pertemuan diperbarui.',
      k_noclass: 'Tidak ada kelas', k_noclass_ok: 'Pertemuan dibatalkan (tidak ada kelas).', k_reopen: 'Aktifkan lagi', k_reopened: 'Pertemuan diaktifkan lagi.',
      tab_kontak: 'Kontak', kontak_sub: 'Buku kontak dengan gelar. Dipakai untuk mengisi penerima dan salam pembuka surat.', c_add: 'Tambah kontak', c_search: 'Cari kontak', c_new: 'Kontak baru', c_edit: 'Ubah kontak',
      c_f_name: 'Nama (tanpa gelar)', c_f_title: 'Sapaan', c_f_front: 'Gelar depan', c_f_back: 'Gelar belakang', c_full: 'Ditulis di surat:', c_f_email: 'Email', c_f_org: 'Organisasi', c_f_role: 'Jabatan', c_f_phone: 'No. HP / WhatsApp',
      c_none: 'Belum ada kontak. Ketuk "Tambah kontak".', c_nomatch: 'Tidak ada kontak yang cocok.', c_none_pk: 'Belum ada kontak. Tambahkan dulu di tab Kontak.', c_no_email: '(tanpa email)', c_write: 'Tulis surat',
      c_saved: 'Kontak tersimpan.', c_deleted: 'Kontak dihapus.', c_del_confirm: 'Hapus kontak {x}?', c_v_name: 'Nama belum diisi.',
      s_contacts: 'Pilih dari kontak', pk_title: 'Pilih kontak', pk_to: 'Masukkan ke Kepada', pk_cc: 'Masukkan ke Cc', pk_none: 'Centang minimal satu kontak yang punya email.',
      s_sched: 'Jadwalkan pengiriman', s_sd: 'Tanggal kirim', s_st: 'Jam kirim (WIB)', s_sched_hint: 'Dikirim otomatis sekitar 0\u201310 menit setelah jam ini. Salam pembuka mengikuti waktu kirim.',
      s_schedule: 'Jadwalkan', s_sched_confirm: 'Klik lagi untuk menjadwalkan ke {to}', s_ok_sched: 'Terjadwal. Surat ke {to} akan dikirim sekitar {at} WIB.', s_e_sched: 'Pilih tanggal dan jam kirim.', s_e_sched_past: 'Waktu kirim harus di masa depan.',
      sq_title: 'Terjadwal', sq_at: 'dikirim sekitar {at}', sq_sending: 'sedang dikirim', sq_failed: 'gagal', sq_cancel: 'Batalkan', sq_dismiss: 'Buang',
      s_rsvp: 'Minta konfirmasi kehadiran (RSVP)', s_rsvp_by: 'Batas menjawab (opsional)', s_rsvp_hint: 'Tiap penerima dapat email sendiri dengan tautan unik. Cc tidak bisa dipakai bersama RSVP. Surat tes memakai tautan contoh.',
      rv_title: 'Balasan RSVP', rv_yes: 'Hadir', rv_no: 'Tidak hadir', rv_maybe: 'Mungkin', rv_wait: 'Menunggu',
      qa_ph: 'Tambah cepat: "Rapat dengan Pak Budi besok jam 3 sore di Kantor"', qa_go: 'Isi form', qa_empty: 'Tulis dulu kalimatnya.', qa_read: 'Terbaca: {x}. Cek dulu lalu simpan.', qa_nodate: 'tanggal tidak terbaca (diisi hari ini)', qa_notime: 'jam tidak terbaca', qa_date: 'tanggal', qa_time: 'jam', qa_loc: 'tempat',
      s_ics: 'Lampirkan undangan kalender (.ics) dari jadwal terkait', s_e_ics: 'Pilih jadwal terkait dulu untuk melampirkan undangan kalender.',
      tab_meeting: 'Meeting', meet_title: 'Meeting', meet_sub: 'Meeting online atau offline. Yang online otomatis dapat link Google Meet sesuai jamnya.', m_add: 'Tambah meeting', m_new: 'Meeting baru', m_edit: 'Ubah meeting',
      m_f_event: 'Nama acara', m_f_mode: 'Jenis', m_online: 'Online', m_offline: 'Offline', m_online_hint: 'Link Google Meet dibuat otomatis setelah disimpan.', m_f_people: 'Peserta', m_addp: 'Tambah peserta', m_pname: 'Nama', m_pemail: 'Email (opsional)',
      m_invite: 'Kirim undangan Google Calendar ke peserta yang punya email', m_title_prev: 'Judul di kalender:', m_none: 'Belum ada meeting di sini.', m_with: 'Peserta', m_nolink: 'Link Meet belum ada', m_join: 'Gabung', m_copy: 'Salin link', m_copied: 'Link Meet disalin.',
      m_mklink: 'Buat link Meet', m_making: 'Membuat link Meet\u2026', m_made: 'Link Meet dibuat.', m_invite_mail: 'Tulis undangan', m_saving: 'Menyimpan dan membuat link Meet\u2026', m_saved: 'Meeting tersimpan.', m_v_event: 'Nama acara belum diisi.', m_meet_err: 'Meeting tersimpan, tapi link Meet belum jadi: ', btn_remove: 'Hapus',
      todo_placeholder: '',
      tab_todo: 'To-do', todo_title: 'To-do', todo_sub: 'Yang harus dikerjakan. Dua tanggal, keduanya opsional: kapan mau dikerjakan dan deadline sebenarnya.', td_add: 'Tambah detail', td_ph: 'Tulis tugas lalu Enter (di tab Hari ini otomatis untuk hari ini)', td_quick: 'Tambah',
      td_today: 'Hari ini', td_all: 'Semua', td_done: 'Selesai', td_g_late: 'Terlambat', td_g_today: 'Hari ini', td_g_next: 'Mendatang', td_g_none: 'Tanpa tanggal', td_none: 'Belum ada tugas.', td_none_today: 'Tidak ada tugas untuk hari ini.', td_none_done: 'Belum ada tugas selesai.',
      td_new: 'Tugas baru', td_edit: 'Ubah tugas', td_f_title: 'Tugas', td_f_plan: 'Mau dikerjakan (opsional)', td_f_due: 'Deadline sebenarnya (opsional)', td_f_hint: 'Tugas muncul di Hari ini mulai tanggal "mau dikerjakan", atau saat deadline tiba. Keduanya juga masuk ke email briefing pagi.',
      td_plan: 'Dikerjakan', td_due: 'Deadline', td_mark: 'Tandai selesai', td_del_confirm: 'Hapus tugas "{x}"?', td_v_title: 'Tugas belum ditulis.', td_v_order: 'Tanggal mau dikerjakan tidak boleh setelah deadline.',
      p_pattern: 'Pola', p_one: 'Satu hari', p_multi: 'Beberapa hari', p_repeat: 'Berulang', p_wd: 'Hari dalam seminggu', p_from: 'Mulai tanggal', p_to: 'Sampai tanggal', p_make: 'Buat daftar hari', p_add: '+ Tambah hari', p_loc_day: 'Tempat hari ini (opsional)', p_count: '{n} hari akan dibuat. Tiap hari bisa diubah jam dan tempatnya.', p_count0: 'Belum ada hari.', p_need2: 'Isi minimal 2 hari.', p_need1: 'Belum ada hari. Pilih hari lalu ketuk Buat daftar hari.', p_nodate: 'Ada hari yang tanggalnya kosong.', p_dup: 'Ada dua entri di tanggal dan jam yang sama.', p_saved: '{n} entri jadwal dibuat.', p_cancel_series: 'Batalkan seri', p_confirm_series: 'Batalkan semua entri seri ini (mulai hari ini)?', p_series_done: '{n} entri dibatalkan.', p_rm: 'Hapus hari', menu: 'Menu',

      next_up: 'Berikutnya',

      td_f_time: 'Jam (opsional)', td_f_for: 'Jam ini untuk', td_f_rem: 'Ingatkan lewat email', td_r120: '2 jam sebelum', td_r60: '1 jam sebelum', td_r30: '30 menit sebelum', td_rem_hint: 'Pengingat dikirim ke email lo. Yang waktunya sudah lewat saat disimpan tidak dikirim.', td_v_time: 'Jam butuh tanggal deadline atau tanggal dikerjakan.',

      a_p_guest: 'Terima tamu', a_f_party: 'Nama pihak / tamu / lokasi', a_f_pack: 'Ada packing (H-1 di Ruang Marketing)', a_info_np: 'Akan dibuat {n} jadwal: kegiatan {d} hari dan pengingat PUIS jam 18:00 tiap hari kegiatan (tanpa packing).',

      p_edit_one: 'Ubah hari ini saja', p_edit_all: 'Ubah semua mulai hari ini', p_edit_all_note: 'Perubahan berlaku untuk entri ini dan semua entri sesudahnya di seri yang sama. Tanggal tidak berubah.', p_updated: '{n} entri diubah.', p_restore_series: 'Aktifkan lagi seri', p_restored: '{n} entri diaktifkan lagi.', p_copy: 'Salin', p_copy_hint: 'Salinan dibuat untuk seminggu kemudian. Ubah tanggalnya kalau perlu.',

      sy_btn: '↻ Sinkron sekarang', sy_run: 'Menyinkronkan…', sy_done: 'Selesai: {a} acara dikirim ke Kalender, {b} perubahan dari Kalender masuk.', sy_err: '{n} baris gagal, lihat kolom Status sinkron.', sy_started: 'Pembacaan perubahan Kalender mulai aktif.', sy_sheetwin: '{n} perubahan Kalender dilewati karena baris di Sheet lebih baru.', sy_sig: 'Perubahan dari Kalender mungkin tidak terbaca (rumus tanda sinkron beda). Kabari Claude.',

      view_list: 'Daftar', view_day: 'Hari', view_3day: '3 Hari', view_week: 'Minggu', view_month: 'Bulan', cal_today: 'Hari ini',
      cal_more: '+{n} lagi', cal_prev: 'Sebelumnya', cal_next: 'Berikutnya', f_clash: 'Bentrok dengan: {x}', cal_empty_hint: 'Ketuk area kosong untuk menambah jadwal di jam itu.',
      s_e_uploading: 'Tunggu, file masih diunggah.', s_e_limit_files: 'Maksimal {n} lampiran per email.', s_e_limit_mb: 'Total lampiran melebihi {mb} MB.',
      v_loading: 'Memuat surat...', v_nodata: 'Isi surat ini tidak tersimpan, karena dikirim sebelum riwayat isi aktif atau terlalu panjang. Yang tersedia hanya keterangannya.',
      surat_form_title: 'Tulis email', s_from: 'Dikirim dari', s_to: 'Kepada', s_cc: 'Cc (opsional)', s_nama: 'Nama penerima (untuk salam pembuka)',
      s_lang: 'Bahasa email', s_part: 'Salam sesuai waktu', s_event: 'Jadwal terkait (opsional)', s_tpl: 'Template (mengikuti bahasa email)',
      s_cardtitle: 'Judul kartu (opsional)', s_maps: 'Link Google Maps (opsional)', s_subject: 'Subjek',
      s_body: 'Isi (tanpa salam pembuka dan tanda tangan; keduanya otomatis)',
      s_body_hint: 'Paragraf dipisah baris kosong. Baris "- Label: isi" jadi kartu rincian. **tebal**, [teks](https://tautan).',
      s_files: 'Lampiran dari Google Drive (opsional): tempel tautan file, satu per baris', s_subj_prev: 'Subjek:',
      s_test: 'Kirim tes ke saya', s_send: 'Kirim', s_new: 'Surat baru', s_send_confirm: 'Klik lagi untuk kirim ke {to}',
      s_part_auto: 'Otomatis (sesuai jam kirim)', s_part_pagi: 'Pagi / Good morning', s_part_siang: 'Siang / Good afternoon', s_part_sore: 'Sore / Good afternoon', s_part_malam: 'Malam / Good evening', s_part_none: 'Tanpa salam waktu (Yth. / Dear)',
      s_free: '(Tulis bebas)', s_none: '(tidak ada)', s_no_ver: '(belum ada versi {l})',
      s_loading: 'Memuat...', s_checking: 'Memeriksa lampiran...', s_sending: 'Mengirim...', s_sending_test: 'Mengirim tes...',
      s_e_to: 'Isi alamat penerima (Kepada).', s_e_subject: 'Subjek masih kosong.', s_e_body: 'Isi email masih kosong.', s_e_fields: 'Isi dulu kolom: {f}',
      s_e_files_busy: 'Tunggu, lampiran sedang diperiksa.', s_e_files_bad: 'Ada lampiran yang bermasalah (tanda merah di bawah kolom lampiran). Perbaiki atau hapus dulu.',
      s_tpl_loaded: 'Template dimuat.', s_tpl_dirty: 'Teks sudah Anda sunting, jadi tidak diganti otomatis. Pilih template lagi untuk memuat versi bahasa ini.',
      s_ok_sent: 'Terkirim ke {to}.', s_ok_test: 'Tes terkirim ke {to}. Cek kotak masuk Anda.', s_att: ' Lampiran ({n}): {names}.', s_noatt: ' Tanpa lampiran.',
      s_log_err: ' Email terkirim, tapi gagal dicatat di Surat Keluar: ',
      s_sender_warn: 'Skrip tidak berjalan sebagai akun Secretariat, jadi email tidak bisa dikirim.',
      s_max_files: 'Maksimal {n} lampiran.',
      row_user: 'Masuk sebagai',
      row_sender: 'Pengirim email dan kalender',
      row_time: 'Waktu server (WIB)',
      row_sheet: 'Baris di tab Jadwal',
      row_status: 'Status',
      status_ok: 'Semua terhubung',
      status_warn: 'Perlu dicek',
      sender_bad: 'Skrip tidak berjalan sebagai akun Secretariat. Deploy ulang dengan "Execute as: Me" memakai akun Secretariat.',
      sheet_bad: 'Sheet bermasalah: ',
      btn_check: 'Periksa lagi',
      btn_logout: 'Keluar',
      checking: 'Memeriksa...',
      err_config: 'Konfigurasi belum lengkap. Isi GOOGLE_CLIENT_ID dan API_URL di config.js.',
      err_network: 'Tidak bisa menghubungi server. Cek koneksi internet lalu coba lagi.',
      err_bad_response: 'Jawaban server tidak terbaca. Pastikan deployment Apps Script berakses "Anyone" dan memakai versi terbaru.',
      err_forbidden: 'Akun {email} tidak diizinkan.',
      err_bad_credential: 'Login Google ditolak. Coba lagi.',
      err_unauthorized: 'Sesi berakhir. Silakan masuk lagi.',
      err_server_error: 'Terjadi kesalahan di server.',
      err_server_config: 'Server belum siap: CLIENT_ID di Api.gs belum diisi.',
      err_google_load: 'Tombol login Google belum termuat. Muat ulang halaman.'
    },
    en: {
      login_title: 'Welcome back.',
      login_sub: 'The schedule, letters and notes of the Office of Noel Ottley live here. Sign in with your registered Google account.',
      login_note: 'Registered accounts only.',
      signing_in: 'Checking account...',
      conn_title: 'System status',
      conn_sub: 'System check.',
      btn_refresh: 'Refresh',
      agenda_title: 'Agenda',
      agenda_sub: 'The coming seven days.',
      agenda_empty: 'A clear week ahead. A good time to breathe.',
      hello_pagi: 'Good morning', hello_siang: 'Good afternoon', hello_sore: 'Good afternoon', hello_malam: 'Good evening',
      sum_zero: 'Nothing on the agenda today.', sum_one: 'One item on the agenda today.', sum_n: '{n} items on the agenda today.',
      surat_title: 'Letter history',
      surat_sub: 'The last fifteen letters.',
      surat_empty: 'No letters have gone out yet.',
      today: 'Today', tomorrow: 'Tomorrow', allday: 'All day', draft: 'Draft', guests_n: '{n} invited',
      maps: 'Map', to_: 'To', cc_: 'Cc', att_: 'Attachments', by_: 'by', sent: 'Sent',
      loading: 'Loading...',
      tab_home: 'Home', tab_jadwal: 'Schedule', tab_surat: 'Letters', tab_catatan: 'Notes',
      jadwal_title: 'Schedule', jadwal_sub: 'Everything recorded here also goes into Google Calendar.',
      j_add: 'Add item', scope_upcoming: 'Upcoming', scope_past: 'Past', scope_cancelled: 'Cancelled',
      j_empty_upcoming: 'Nothing upcoming yet. Press "Add item" to begin.', j_empty_past: 'No past items.', j_empty_cancelled: 'No cancelled items.',
      j_edit: 'Edit', j_cancel: 'Cancel item', j_restore: 'Reactivate', j_confirm_cancel: 'Cancel "{t}"? The Google Calendar event will be removed too.',
      j_fix: 'Needs fixing: ', j_more: 'Showing 200 of {n} items.', j_sync_err: 'Saved to the Sheet, but syncing to Calendar had a problem: ',
      j_saved: 'Saved.', j_new: 'New item', j_edit_title: 'Edit item',
      f_title: 'Title', f_date: 'Date', f_start: 'Start', f_end: 'End', f_time_hint: 'Leave start empty for an all-day event.',
      f_loc: 'Location / link', f_maps: 'Google Maps link (optional)', f_guests: 'Invite (emails, comma separated)', f_rem: 'Reminders (max 5)',
      f_rem_none: 'No reminder', f_notes: 'Notes', f_status: 'Status',
      st_Aktif: 'Active', st_Draf: 'Draft', st_Batal: 'Cancelled',
      btn_save: 'Save', btn_close: 'Close', saving: 'Saving...',
      u_min: 'min', u_hour: 'h', u_day: 'd', u_week: 'w',
      v_title: 'Title is required.', v_date: 'Pick a date.',
      catatan_title: 'Notes', catatan_sub: 'A place for anything that must not be forgotten.', n_add: 'Write a note',
      n_search: 'Search', n_all: 'All', n_empty: 'No notes yet. Write the first one.', n_none: 'No matching notes.',
      n_f_title: 'Title (optional)', n_f_body: 'Body', n_f_tags: 'Tags (comma separated)', n_new: 'New note', n_edit_t: 'Edit note',
      n_edit: 'Edit', n_del: 'Delete', n_more: 'Read more', n_less: 'Collapse', n_del_confirm: 'Delete this note? This cannot be undone.', n_saved: 'Note saved.', n_deleted: 'Note deleted.',
      v_note: 'The note is empty.',
      surat_page_sub: 'Letters already sent, and a place to write new ones.', s_write: 'Write letter', s_back: '\u2190 Letter history',
      sh_empty: 'No letters have gone out yet. Press "Write letter" to begin.',
      d_mail: 'Write a letter for this item', d_loc: 'Location', d_guests: 'Invited', d_rem: 'Reminders', d_notes: 'Notes', d_sync: 'Calendar', d_before: 'before', d_no_rem: 'No reminder', d_none: '-',
      v_to: 'To', v_cc: 'Cc', v_by: 'Sent by', v_lang: 'Language', v_tpl: 'Template', v_att: 'Attachments',
      s_upload: 'Attachments from this device (max {mb} MB per file)', s_pick: 'Choose files', s_drop: 'or drag files here',
      s_up_busy: 'uploading...', s_up_big: 'Larger than {mb} MB.', s_up_type: 'File type blocked by Gmail.', s_up_x: 'Remove',
      tab_kelas: 'Classes', kelas_title: 'Classes', kelas_sub: 'Your course timetable. Moving a class or switching online/offline is one tap.', k_add: 'Add a course',
      k_new: 'New course', k_f_name: 'Course name', k_f_lect: 'Lecturer', k_f_room: 'Room', k_f_mode: 'Mode', k_offline: 'Offline', k_online: 'Online',
      k_f_remind: 'Reminder (minutes before)', k_noremind: 'No reminder', k_f_slots: 'Days & times', k_f_day: 'Day', k_addslot: '+ Add another day',
      k_f_from: 'From', k_f_to: 'Until', k_f_skip: 'Holidays & exams (skipped)', k_skip_hint: 'From the 2026/2027 Academic Calendar. Untick if classes still run.',
      k_f_notes: 'Notes (optional)', k_count: '{n} sessions will be created (tap ✕ to skip a date)', k_count0: 'No sessions yet. Pick days, times and a period.', k_rm: 'Remove',
      k_makeup: 'Make-up Class', k_m_date: 'New date', k_m_moved: 'Move to a new date/time', k_m_msg: 'Message to share', k_copy: 'Copy message', k_copied: 'Message copied.',
      k_none: 'No courses yet. Tap "Add a course".', k_next: 'Next', k_left: '{n} sessions left', k_done: 'No upcoming sessions.', k_sessions: 'View sessions', k_hide: 'Hide',
      k_stop: 'Stop', k_stop_confirm: 'Cancel all sessions of {x} from today onward?', k_to_online: 'Make online', k_to_offline: 'Make offline', k_at: 'at',
      k_saving: 'Saving...', k_saving_long: 'Saving and adding to Google Calendar. This can take up to a minute, please keep this open.', k_saved: '{n} sessions saved.', k_made: 'Make-up saved.', k_changed: 'Mode changed.', k_stopped: 'Course stopped.',
      k_sync_err: 'Saved to the Sheet, but the Google Calendar sync is not finished. It will continue automatically.',
      k_v_name: 'Course name is empty.', k_v_slots: 'Set a start time for every class day.', k_v_none: 'No matching dates. Check days and period.', k_v_when: 'Fill in the new date and time.', k_v_end: 'End time must be after start time.',
      k_where_on: 'online', k_where_room: 'in room {r}', k_where_off: 'offline',
      k_msg_move: 'Hi, schedule change: the {n} class originally on {a} is moved (Make-up Class) to {b}, {w}. Thank you.',
      k_msg_mode: 'Hi, update: the {n} class on {a} will be held {w}. Thank you.',
      tab_mc: 'MC & Moderator', mc_title: 'MC & Moderator', mc_sub: 'Event, rehearsal and grand rehearsal schedules. Each can happen more than once and goes straight into your calendar.', mc_add: 'Add event', mc_new: 'New MC / Moderator event', mc_edit: 'Edit MC / Moderator event', mc_f_event: 'Event name', mc_f_role: 'Role', mc_f_org: 'Organizer', mc_f_loc: 'Event venue', mc_s_acara: 'Event schedule (show day)', mc_s_latihan: 'Rehearsal schedule', mc_s_gr: 'Grand rehearsal', mc_add_row: '+ Add schedule', mc_f_contact: 'Committee contact', mc_f_dress: 'Dress code', mc_f_script: 'Script / rundown link', mc_row_loc: 'Venue (empty = same as event)', mc_row_maps: 'Maps link (optional)', mc_none: 'No events here yet.', mc_info: '{n} calendar items will be created.', mc_saved: '{n} MC items created.', mc_cancel: 'Cancel', mc_cancel_ask: 'Cancel "{x}"? All its schedules (event, rehearsals, grand rehearsal) are cancelled too. Reason (optional):', mc_cancelled: 'Event cancelled.', mc_v_event: 'Enter the event name.', mc_v_acara: 'Add at least one event schedule with a date and start time.', mc_v_row: 'Every schedule needs a date and a start time.', mc_wa: 'WhatsApp', mc_script: 'Script', mc_by: 'Organizer', mc_sec_acara: 'Event', mc_sec_latihan: 'Rehearsal', mc_sec_gr: 'Grand rehearsal', mc_dress: 'Dress code',
      tab_amb: 'Student Ambassador', amb_title: 'Student Ambassador', amb_sub: 'School assignments: the day-before packing, the event itself and a 6 PM PUIS reminder are created automatically.', a_add: 'Add assignment',
      a_new: 'New assignment', a_edit: 'Edit assignment', a_f_school: 'School name', a_f_city: 'City / area', a_f_type: 'Destination type', a_in: 'In town (Greater Jakarta)', a_out: 'Out of town', a_in_s: 'In town', a_out_s: 'Out of town',
      a_type_hint: 'Detected from the city. Greater Jakarta = in town, anywhere else = out of town (can span several days).', a_f_maps: 'School Google Maps link (optional)', a_f_purpose: 'Purpose', a_p_pres: 'Presentation', a_p_both: 'Edufair & Presentation', a_p_other: 'Other (type your own)', a_f_assign: 'Assigned by (Assign By)',
      a_f_from: 'Date', a_f_to: 'Until', a_f_partners: 'Partners', a_addp: '+ Add partner', a_pname: 'Name', a_pphone: 'WhatsApp no.', a_f_lodge: 'Accommodation', a_l_name: 'Accommodation name', a_l_addr: 'Accommodation address', a_l_maps: 'Accommodation Google Maps link',
      a_info: '{n} items will be created: packing the day before at the Marketing Room, {d} event day(s), and a 6 PM PUIS reminder each event day.', a_none: 'No assignments here yet.', a_puis: 'Copy PUIS entries', a_cancel: 'Cancel',
      a_cancel_ask: 'Cancel the assignment to {x}? Enter a reason (optional):', a_saved: '{n} items created.', a_cancelled: 'Assignment cancelled.', a_lodging: 'Accommodation', a_maps: 'Open Maps', a_by: 'Assigned by', a_copied: 'PUIS entries copied.',
      a_badge_cx: 'Cancelled', a_reason: 'Reason', a_v_school: 'School name is empty.', a_v_date: 'Pick the event date.', a_v_start: 'Set a start time (used for the PUIS entry).', a_v_to: 'End date must be on or after the start date.', t_sync_warn: 'Saved to the Sheet, but the Google Calendar sync is not finished. It will continue automatically.',
      k_l_ranges: 'Dates (you can add several ranges)', k_l_addr: '+ Add another date range', k_l_v_order: 'End date must be on or after the start date.',
      k_libur: 'Manage holidays', k_libur_t: 'Holidays & semesters', k_libur_sub: 'Used when creating class schedules. New semester: add the new dates here.', k_l_label: 'Label', k_l_to: 'Until', k_l_kind: 'Type',
      kind_libur: 'Holiday', kind_ujian: 'Exam', kind_sem_break: 'Semester break', kind_semester: 'Semester period', k_l_skip: 'Skip classes', k_l_new: 'New', k_l_add_t: 'Add', k_l_edit_t: 'Edit',
      k_l_skip_yes: 'skipped', k_l_skip_no: 'classes still run', k_clash_t: 'Check classes on holidays', k_clash_sub: 'Finds upcoming class sessions that fall on a holiday.', k_clash_btn: 'Check now', k_clash_none: 'No sessions clash with a holiday.',
      k_clash_cancel: 'Cancel these {n} sessions', k_clash_done: '{n} sessions cancelled.', k_l_saved: 'Saved.', k_l_deleted: 'Deleted.', k_l_del_confirm: 'Delete "{x}"?', k_l_v: 'Fill in the label and start date.', k_edit: 'Edit', k_del: 'Delete',
      k_att_t: 'Attendance', k_att_status: 'Status', k_att_reason: 'Reason (optional)', k_att_present: 'Mark present', att_absent: 'Absent', att_sakit: 'Sick', att_izin: 'Excused', k_att_btn: 'Not attending', k_att_edit: 'Edit attendance', k_att_saved: 'Attendance saved.',
      k_l_ranges: 'Date ranges', k_l_addr: '+ Add date range', k_edit_t: 'Edit course', k_edit_hint: 'Changes apply to sessions from today onward. Sessions that were moved or switched online/offline keep their settings.', k_updated: '{n} sessions updated.',
      k_noclass: 'No class', k_noclass_ok: 'Session cancelled (no class).', k_reopen: 'Reactivate', k_reopened: 'Session reactivated.',
      tab_kontak: 'Contacts', kontak_sub: 'Address book with titles. Used to fill recipients and the greeting of letters.', c_add: 'Add contact', c_search: 'Search contacts', c_new: 'New contact', c_edit: 'Edit contact',
      c_f_name: 'Name (no titles)', c_f_title: 'Salutation', c_f_front: 'Prefix title', c_f_back: 'Suffix title', c_full: 'Written in letters as:', c_f_email: 'Email', c_f_org: 'Organization', c_f_role: 'Position', c_f_phone: 'Phone / WhatsApp',
      c_none: 'No contacts yet. Tap "Add contact".', c_nomatch: 'No matching contacts.', c_none_pk: 'No contacts yet. Add some in the Contacts tab first.', c_no_email: '(no email)', c_write: 'Write letter',
      c_saved: 'Contact saved.', c_deleted: 'Contact deleted.', c_del_confirm: 'Delete contact {x}?', c_v_name: 'Name is empty.',
      s_contacts: 'Pick from contacts', pk_title: 'Pick contacts', pk_to: 'Add to To', pk_cc: 'Add to Cc', pk_none: 'Tick at least one contact that has an email.',
      s_sched: 'Schedule sending', s_sd: 'Send date', s_st: 'Send time (WIB)', s_sched_hint: 'Sent automatically about 0\u201310 minutes after this time. The greeting follows the send time.',
      s_schedule: 'Schedule', s_sched_confirm: 'Click again to schedule to {to}', s_ok_sched: 'Scheduled. The letter to {to} will be sent around {at} WIB.', s_e_sched: 'Pick a send date and time.', s_e_sched_past: 'Send time must be in the future.',
      sq_title: 'Scheduled', sq_at: 'sends around {at}', sq_sending: 'sending now', sq_failed: 'failed', sq_cancel: 'Cancel', sq_dismiss: 'Dismiss',
      s_rsvp: 'Request attendance confirmation (RSVP)', s_rsvp_by: 'Reply by (optional)', s_rsvp_hint: 'Each recipient gets their own email with a unique link. Cc cannot be combined with RSVP. Test emails use a sample link.',
      rv_title: 'RSVP replies', rv_yes: 'Attending', rv_no: 'Not attending', rv_maybe: 'Maybe', rv_wait: 'Waiting',
      qa_ph: 'Quick add: "Meeting with Mr. Budi tomorrow at 3pm at the office"', qa_go: 'Fill form', qa_empty: 'Type a sentence first.', qa_read: 'Read: {x}. Check it, then save.', qa_nodate: 'date not found (set to today)', qa_notime: 'time not found', qa_date: 'date', qa_time: 'time', qa_loc: 'place',
      s_ics: 'Attach calendar invite (.ics) from the linked schedule', s_e_ics: 'Pick a linked schedule first to attach a calendar invite.',
      tab_meeting: 'Meetings', meet_title: 'Meetings', meet_sub: 'Online or offline meetings. Online ones automatically get a Google Meet link for their time.', m_add: 'Add meeting', m_new: 'New meeting', m_edit: 'Edit meeting',
      m_f_event: 'Event name', m_f_mode: 'Type', m_online: 'Online', m_offline: 'Offline', m_online_hint: 'A Google Meet link is created automatically after saving.', m_f_people: 'Participants', m_addp: 'Add participant', m_pname: 'Name', m_pemail: 'Email (optional)',
      m_invite: 'Send Google Calendar invites to participants who have an email', m_title_prev: 'Calendar title:', m_none: 'No meetings here yet.', m_with: 'With', m_nolink: 'No Meet link yet', m_join: 'Join', m_copy: 'Copy link', m_copied: 'Meet link copied.',
      m_mklink: 'Create Meet link', m_making: 'Creating Meet link\u2026', m_made: 'Meet link created.', m_invite_mail: 'Write invitation', m_saving: 'Saving and creating the Meet link\u2026', m_saved: 'Meeting saved.', m_v_event: 'Event name is empty.', m_meet_err: 'Meeting saved, but the Meet link failed: ', btn_remove: 'Remove',
      todo_placeholder: '',
      tab_todo: 'To-do', todo_title: 'To-do', todo_sub: 'Things to get done. Two optional dates: when you plan to do it and the real deadline.', td_add: 'Add details', td_ph: 'Type a task and press Enter (on the Today tab it is set for today)', td_quick: 'Add',
      td_today: 'Today', td_all: 'All', td_done: 'Done', td_g_late: 'Overdue', td_g_today: 'Today', td_g_next: 'Upcoming', td_g_none: 'No date', td_none: 'No tasks yet.', td_none_today: 'Nothing to do today.', td_none_done: 'No completed tasks yet.',
      td_new: 'New task', td_edit: 'Edit task', td_f_title: 'Task', td_f_plan: 'Plan to do on (optional)', td_f_due: 'Actual deadline (optional)', td_f_hint: 'A task shows under Today from its "plan" date, or when the deadline arrives. Both also go into the morning briefing email.',
      td_plan: 'Plan', td_due: 'Deadline', td_mark: 'Mark done', td_del_confirm: 'Delete task "{x}"?', td_v_title: 'Task is empty.', td_v_order: 'The plan date cannot be after the deadline.',
      p_pattern: 'Pattern', p_one: 'One day', p_multi: 'Several days', p_repeat: 'Repeating', p_wd: 'Days of the week', p_from: 'From date', p_to: 'Until date', p_make: 'Generate days', p_add: '+ Add day', p_loc_day: 'Place for this day (optional)', p_count: '{n} days will be created. You can change each day\'s time and place.', p_count0: 'No days yet.', p_need2: 'Add at least 2 days.', p_need1: 'No days yet. Pick weekdays, then tap Generate days.', p_nodate: 'A day has no date.', p_dup: 'Two entries share the same date and time.', p_saved: '{n} schedule entries created.', p_cancel_series: 'Cancel series', p_confirm_series: 'Cancel every entry of this series (from today)?', p_series_done: '{n} entries cancelled.', p_rm: 'Remove day', menu: 'Menu',

      next_up: 'Up next',

      td_f_time: 'Time (optional)', td_f_for: 'This time is for', td_f_rem: 'Remind me by email', td_r120: '2 hours before', td_r60: '1 hour before', td_r30: '30 minutes before', td_rem_hint: 'Reminders go to your email. Any whose time has already passed when you save are skipped.', td_v_time: 'A time needs a deadline date or a work date.',

      a_p_guest: 'Hosting guests', a_f_party: 'Party / guest / venue name', a_f_pack: 'Include packing (day before, Marketing Room)', a_info_np: '{n} items will be created: {d} event day(s) and a 6 PM PUIS reminder each event day (no packing).',

      p_edit_one: 'Edit this day only', p_edit_all: 'Edit all from this day', p_edit_all_note: 'Changes apply to this entry and every later entry in the same series. Dates do not change.', p_updated: '{n} entries updated.', p_restore_series: 'Reactivate series', p_restored: '{n} entries reactivated.', p_copy: 'Duplicate', p_copy_hint: 'Copy set one week later. Change the date if needed.',

      sy_btn: '↻ Sync now', sy_run: 'Syncing…', sy_done: 'Done: {a} events sent to Calendar, {b} changes pulled from Calendar.', sy_err: '{n} rows failed, see the Sync status column.', sy_started: 'Reading Calendar changes is now active.', sy_sheetwin: '{n} Calendar changes were skipped because the Sheet row is newer.', sy_sig: 'Changes from Calendar may not be picked up (sync signature differs). Tell Claude.',

      view_list: 'List', view_day: 'Day', view_3day: '3 Days', view_week: 'Week', view_month: 'Month', cal_today: 'Today',
      cal_more: '+{n} more', cal_prev: 'Previous', cal_next: 'Next', f_clash: 'Clashes with: {x}', cal_empty_hint: 'Tap an empty area to add an item at that time.',
      s_e_uploading: 'Please wait, files are still uploading.', s_e_limit_files: 'Maximum {n} attachments per email.', s_e_limit_mb: 'Total attachments exceed {mb} MB.',
      v_loading: 'Loading letter...', v_nodata: 'The content of this letter was not saved, because it was sent before content history was enabled or it was too long. Only the details are available.',
      surat_form_title: 'Write email', s_from: 'Sent from', s_to: 'To', s_cc: 'Cc (optional)', s_nama: 'Recipient name (for the greeting)',
      s_lang: 'Email language', s_part: 'Time-of-day greeting', s_event: 'Related schedule (optional)', s_tpl: 'Template (follows the email language)',
      s_cardtitle: 'Card title (optional)', s_maps: 'Google Maps link (optional)', s_subject: 'Subject',
      s_body: 'Body (without greeting and signature; both are automatic)',
      s_body_hint: 'Separate paragraphs with a blank line. A line "- Label: text" becomes a detail card. **bold**, [text](https://link).',
      s_files: 'Attachments from Google Drive (optional): paste file links, one per line', s_subj_prev: 'Subject:',
      s_test: 'Send test to me', s_send: 'Send', s_new: 'New letter', s_send_confirm: 'Click again to send to {to}',
      s_part_auto: 'Automatic (by send time)', s_part_pagi: 'Morning / Pagi', s_part_siang: 'Afternoon / Siang', s_part_sore: 'Afternoon / Sore', s_part_malam: 'Evening / Malam', s_part_none: 'No time greeting (Dear / Yth.)',
      s_free: '(Write freely)', s_none: '(none)', s_no_ver: '(no {l} version yet)',
      s_loading: 'Loading...', s_checking: 'Checking attachments...', s_sending: 'Sending...', s_sending_test: 'Sending test...',
      s_e_to: 'Enter the recipient address (To).', s_e_subject: 'Subject is empty.', s_e_body: 'Body is empty.', s_e_fields: 'Fill in first: {f}',
      s_e_files_busy: 'Please wait, attachments are being checked.', s_e_files_bad: 'Some attachments have problems (red marks under the attachment box). Fix or remove them first.',
      s_tpl_loaded: 'Template loaded.', s_tpl_dirty: 'You edited the text, so it was not replaced. Pick the template again to load this language version.',
      s_ok_sent: 'Sent to {to}.', s_ok_test: 'Test sent to {to}. Check your inbox.', s_att: ' Attachments ({n}): {names}.', s_noatt: ' No attachments.',
      s_log_err: ' Email sent, but logging to Surat Keluar failed: ',
      s_sender_warn: 'The script is not running as the Secretariat account, so email cannot be sent.',
      s_max_files: 'Maximum {n} attachments.',
      row_user: 'Signed in as',
      row_sender: 'Email and calendar sender',
      row_time: 'Server time (WIB)',
      row_sheet: 'Rows in Schedule tab',
      row_status: 'Status',
      status_ok: 'All connected',
      status_warn: 'Needs attention',
      sender_bad: 'The script is not running as the Secretariat account. Redeploy with "Execute as: Me" using the Secretariat account.',
      sheet_bad: 'Sheet problem: ',
      btn_check: 'Check again',
      btn_logout: 'Sign out',
      checking: 'Checking...',
      err_config: 'Configuration incomplete. Fill in GOOGLE_CLIENT_ID and API_URL in config.js.',
      err_network: 'Cannot reach the server. Check your internet connection and try again.',
      err_bad_response: 'Unreadable server response. Make sure the Apps Script deployment allows "Anyone" and uses the latest version.',
      err_forbidden: 'Account {email} is not allowed.',
      err_bad_credential: 'Google sign-in was rejected. Please try again.',
      err_unauthorized: 'Session expired. Please sign in again.',
      err_server_error: 'A server error occurred.',
      err_server_config: 'Server not ready: CLIENT_ID in Api.gs is not set.',
      err_google_load: 'Google sign-in button did not load. Reload the page.'
    }
  };

  var state = { lang: 'id', session: null, busy: false };

  var APP_V = '46', missingIds = [];
  // Kalau ada elemen yang tidak ketemu (mis. index.html belum versi terbaru), jangan sampai seluruh aplikasi macet: pakai elemen kosong.
  function $(id) {
    var e = document.getElementById(id);
    if (!e) { if (missingIds.indexOf(id) < 0) missingIds.push(id); e = document.createElement('div'); }
    return e;
  }
  // ---------- tema: otomatis -> terang -> gelap ----------
  var KEY_THEME = 'ottley.theme';
  function themeMode() { var v = null; try { v = window.localStorage.getItem(KEY_THEME); } catch (e) { /* abaikan */ } return v === 'light' || v === 'dark' ? v : 'auto'; }
  function applyThemeUi() {
    var m = themeMode(), root = document.documentElement;
    if (m === 'auto') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', m);
    var dark = m === 'dark' || (m === 'auto' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    var tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.setAttribute('content', '#060b17');
    var b = document.getElementById('btn-theme');
    if (b) { var lab = { auto: 'Tema: Otomatis / Auto', light: 'Tema: Terang / Light', dark: 'Tema: Gelap / Dark' }[m]; b.setAttribute('aria-label', lab); b.title = lab; }
  }
  function cycleTheme() {
    var next = { auto: 'light', light: 'dark', dark: 'auto' }[themeMode()];
    try { if (next === 'auto') window.localStorage.removeItem(KEY_THEME); else window.localStorage.setItem(KEY_THEME, next); } catch (e) { /* abaikan */ }
    applyThemeUi();
  }
  function versionBanner(extra) {
    var m = document.querySelector('meta[name="app-v"]'), v = m ? m.getAttribute('content') : '';
    if (v === APP_V && !missingIds.length && !extra) return;
    var b = document.createElement('div');
    b.setAttribute('role', 'alert');
    b.style.cssText = 'background:#fff3cd;color:#5c4400;border-bottom:2px solid #d9b44a;padding:10px 16px;font:600 14px/1.4 system-ui,sans-serif;position:relative;z-index:99';
    b.textContent = extra || ('File web tidak sama versinya (index.html: ' + (v || 'lama') + ', app.js: ' + APP_V + '). Upload ulang index.html, app.js, style.css, dan sw.js dari paket terbaru, lalu muat ulang dua kali.');
    document.body.insertBefore(b, document.body.firstChild);
  }

  // ---------- storage (aman kalau diblokir) ----------
  function lsGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* abaikan */ } }
  function lsDel(k) { try { window.localStorage.removeItem(k); } catch (e) { /* abaikan */ } }

  // ---------- bahasa ----------
  Object.assign(I18N.id, {"sky_jadwal": "Lihat jadwal", "sky_surat": "Tulis surat", "sky_next": "Berikutnya", "sky_none": "Tidak ada jadwal berikutnya", "sky_ag": "{n} agenda hari ini", "sky_ag0": "Hari ini kosong", "sky_su": "{n} surat terakhir", "sky_td": "{n} to-do terbuka"});
  Object.assign(I18N.id, {"iz_body_mc": "Yth. {l},\n\nSaya Noel Jacob Ottley, mahasiswa mata kuliah {c}. Dengan hormat, saya memohon izin untuk tidak dapat mengikuti perkuliahan pada {d} pukul {t} karena bertugas pada kegiatan berikut: {a}.\n\nSaya akan mengejar materi dan tugas dari pertemuan tersebut. Atas pengertian Bapak/Ibu, saya ucapkan terima kasih.\n\nHormat saya,\nNoel Jacob Ottley"});
  Object.assign(I18N.id, {"wg_title": "Widget layar HP", "wg_sub": "Web ini tidak bisa jadi widget bawaan HP. Cara paling bisa: HP membaca 'jadwal berikutnya' lewat link rahasia, lalu ditampilkan aplikasi widget (Scriptable di iPhone, KWGT atau HTTP Widget di Android). Panduannya ada di file widget-panduan.md.", "wg_url": "Link widget (rahasia, jangan dibagikan)", "wg_copy": "Salin link", "wg_renew": "Buat link baru", "wg_how": "Siapa pun yang punya link ini bisa melihat 5 jadwal berikutnya (judul, jam, lokasi). Kalau bocor, klik Buat link baru dan yang lama langsung mati.", "wg_on": "Widget aktif.", "wg_off": "Widget mati. Tidak ada link yang bisa dipakai.", "wg_enable": "Aktifkan widget", "wg_disable": "Matikan widget", "wg_copied": "Link disalin.", "wg_renew_confirm": "Buat link baru? Widget yang memakai link lama berhenti sampai link barunya dipasang.", "wg_nourl": "Link belum tersedia. Pastikan Web App sudah di-deploy ulang."});
  Object.assign(I18N.id, {"tab_stat": "Statistik", "tab_rekap": "Rekap", "tab_cari": "Cari", "tab_atur": "Pengaturan", "prio_lbl": "Prioritas", "prio_Penting": "Penting", "prio_Sedang": "Sedang", "prio_Rendah": "Rendah", "prio_only": "Penting saja", "prio_none": "Tidak ada jadwal Penting.", "share_btn": "Bagikan", "share_title": "Bagikan agenda", "share_wa": "WhatsApp", "share_copy": "Salin", "share_mail": "Kirim ke email", "sh_today": "Hari ini", "sh_tomorrow": "Besok", "sh_week": "Minggu ini", "sh_nweek": "Minggu depan", "sh_agenda": "Agenda", "sh_empty": "Tidak ada jadwal.", "sh_copied": "Teks disalin.", "sh_sending": "Mengirim email...", "sh_sent": "Terkirim ke {to}.", "warn_title": "Perlu perhatian", "warn_clash": "bentrok dengan", "warn_lunch": "tidak ada jeda makan siang", "warn_dinner": "tidak ada jeda makan malam", "warn_skip": "Skip", "warn_off": "Matikan peringatan jeda makan", "warn_more": "+{n} lagi", "warn_less": "Ringkas", "stat_title": "Statistik", "stat_sub": "Gambaran jadwal dan to-do lo, per minggu atau per bulan.", "per_week": "Minggu", "per_month": "Bulan", "st_events": "Jadwal", "st_hours": "Jam terjadwal", "st_active": "Hari aktif", "st_done": "To-do selesai", "st_vs_prev": "vs periode lalu", "st_busiest": "Tersibuk", "st_new": "baru", "st_open": "{n} belum selesai", "st_late": "{n} terlambat", "st_c_hours": "Jam terjadwal per hari", "st_c_hours_sub": "Total durasi jadwal tiap hari (tanpa PUIS dan packing).", "st_c_trend": "Tren harian", "st_c_trend_sub": "Jumlah jadwal dan to-do selesai per hari.", "st_c_kind": "Berdasarkan jenis", "st_c_prio": "Berdasarkan prioritas", "st_none": "Belum ada data.", "st_pen_open": "{n} to-do Penting belum selesai.", "rk_title": "Rekap", "rk_sub": "Ringkasan jadwal dan to-do per minggu atau bulan. Bisa dibagikan atau diekspor.", "rk_xlsx": "Excel", "rk_pdf": "PDF", "rk_sched": "Jadwal", "rk_done": "To-do selesai", "rk_open": "To-do belum selesai", "rk_none": "Tidak ada jadwal di periode ini.", "rk_none_done": "Belum ada.", "rk_none_open": "Tidak ada.", "x_date": "Tanggal", "x_day": "Hari", "x_start": "Mulai", "x_end": "Selesai", "x_title": "Judul", "x_kind": "Jenis", "x_prio": "Prioritas", "x_loc": "Lokasi", "x_status": "Status", "x_done": "Selesai", "x_open": "Belum", "x_due": "Deadline", "cari_title": "Cari", "cari_sub": "Cari di jadwal, to-do, kontak, dan catatan sekaligus.", "cari_ph": "Ketik minimal 2 huruf...", "cari_short": "Ketik minimal 2 huruf.", "cari_jadwal": "Jadwal", "cari_none": "Tidak ada hasil.", "cari_past": "sudah lewat", "atur_title": "Pengaturan", "atur_sub": "Personalisasi, lokasi asal, pengingat, template, widget, dan cadangan data.", "atur_meal": "Jeda makan", "atur_meal_sub": "Beranda memberi peringatan kalau jadwal menutup jam makan siang (11:00-14:30) atau malam (17:30-20:30) tanpa jeda minimal 45 menit.", "atur_meal_on": "Aktifkan peringatan jeda makan", "atur_rutin": "Pengingat rutin", "atur_rutin_sub": "Email pengingat otomatis (makan, minum, dst) di jam yang lo tentukan. Dicek tiap 10 menit.", "atur_rutin_on": "Aktifkan pengingat rutin", "atur_add": "Tambah pengingat", "at_saved": "Pengaturan tersimpan.", "at_max": "Maksimal 8 pengingat.", "atur_tpl": "Template jadwal", "atur_tpl_sub": "Dibuat dari form jadwal lewat tombol \"Simpan template\".", "tpl_none": "Belum ada template.", "tpl_del_confirm": "Hapus template \"{x}\"?", "tpl_lbl": "Template", "tpl_save": "Simpan template", "tpl_none_opt": "Pilih template...", "tpl_prompt": "Nama template:", "tpl_saved": "Template tersimpan.", "a_f_packtime": "Jam packing (H-1)", "sem_btn": "Semester", "sem_title": "Semester", "sem_t_close": "Tutup semester", "sem_t_arc": "Arsip", "sem_info": "Mata kuliah yang dipilih diarsipkan. Pertemuan yang sudah lewat dan catatan kehadiran TETAP tersimpan. Hanya pertemuan yang belum terjadi yang dibatalkan, dan itu bisa diurungkan dari Riwayat.", "sem_name": "Nama semester", "sem_do": "Tutup semester ini", "sem_none": "Tidak ada mata kuliah aktif.", "sem_pick": "Pertemuan: {p} lewat · {u} akan dibatalkan · Hadir {h} · Izin {i} · Sakit {s} · Absen {a}", "sem_confirm": "Tutup {n} mata kuliah sebagai \"{x}\"? Pertemuan yang belum terjadi akan dibatalkan.", "sem_done": "{n} mata kuliah diarsipkan, {c} pertemuan ke depan dibatalkan.", "sem_next": "Semester baru: pilih mata kuliah yang berlanjut. Data dosen, ruang, dan hari disalin, tinggal sesuaikan jam dan periode.", "sem_reuse": "Pakai lagi", "sem_newc": "Tambah mata kuliah baru", "sem_arc_none": "Belum ada semester yang diarsipkan.", "sem_v_pick": "Pilih minimal satu mata kuliah.", "sem_v_name": "Isi nama semester.", "iz_title": "Bentrok dengan kuliah", "iz_sub": "Kegiatan Student Ambassador yang menabrak jadwal kelas. Tandai Izin dan kirim email ke dosen.", "iz_clash": "{c} ({w}) bentrok dengan {a}", "iz_mark": "Tandai Izin", "iz_mail": "Email dosen", "iz_marked": "Kehadiran ditandai Izin.", "iz_subj": "Permohonan izin tidak mengikuti kuliah {c} - {d}", "iz_body": "Yth. {l},\n\nSaya Noel Jacob Ottley, mahasiswa mata kuliah {c}. Dengan hormat, saya memohon izin untuk tidak dapat mengikuti perkuliahan pada {d} pukul {t} karena bertugas sebagai Student Ambassador universitas ({a}).\n\nSaya akan mengejar materi dan tugas dari pertemuan tersebut. Atas pengertian Bapak/Ibu, saya ucapkan terima kasih.\n\nHormat saya,\nNoel Jacob Ottley", "iz_lect": "Bapak/Ibu Dosen", "f_trcalc": "Hitung otomatis (Maps)", "trv_busy": "Menghitung...", "trv_need": "Isi lokasi, tanggal, dan jam mulai dulu.", "trv_needhome": "Belum ada jadwal sebelumnya hari itu. Isi \"Lokasi asal\" di Pengaturan supaya bisa dihitung dari rumah.", "trv_from_prev": "Dari {x} ({l}): sekitar {m} menit ({k} km). Jeda lo {g} menit.", "trv_from_home": "Dari lokasi asal ({l}): sekitar {m} menit ({k} km).", "trv_tight": "Jeda kurang. Butuh sekitar {n} menit termasuk cadangan {b} menit.", "trv_after": "Lanjut ke {x} jam {s} ({l}): sekitar {m} menit, jeda {g} menit.", "trv_after_tight": "Jeda ke acara berikutnya kurang. Butuh sekitar {n} menit termasuk cadangan {b} menit.", "trv_use": "Pakai {m} menit", "trv_note": "Perkiraan rute tanpa macet real-time.", "atur_trv": "Lokasi asal & waktu tempuh", "atur_trv_sub": "Dipakai untuk menghitung waktu tempuh kalau belum ada jadwal sebelumnya di hari itu.", "atur_home": "Lokasi asal (rumah / apartemen)", "atur_buf": "Jeda cadangan (menit)", "at_trv_saved": "Tersimpan.", "td_f_dur": "Estimasi pengerjaan (menit)", "td_slots": "Saran waktu mengerjakan", "td_slots_need": "Isi deadline dulu, nanti web mundur dari tanggal itu.", "td_slots_lbl": "Slot kosong sebelum deadline (klik untuk pakai):", "td_slots_none": "Tidak ada slot kosong sebelum deadline. Coba perkecil estimasi.", "td_slots_past": "Deadline sudah lewat.", "al_btn": "Pasang alarm HP", "al_time": "Alarm berbunyi jam", "al_android": "Buka aplikasi Jam (Android)", "al_ics": "Unduh .ics (iPhone / Calendar)", "al_note_dep": "Diisi jam OTW. ", "al_note_start": "Diisi 30 menit sebelum mulai. ", "al_note_android": "Alarm di aplikasi Jam berbunyi pada jam itu di kesempatan berikutnya, jadi pasang malam sebelumnya atau di hari H. ", "al_note_far": "Jadwal ini masih lebih dari 2 hari lagi, jadi alarm Jam HP belum cocok dipasang. Pakai file .ics, atau pasang H-1. ", "al_note_ics": "File .ics memasang acara dengan peringatan tepat di jam itu di Calendar HP (bukan aplikasi Jam).", "f_remstrong": "Pengingat berlapis (1 jam, 10 menit, saat mulai)", "rem_now": "Saat mulai", "hist_btn": "Riwayat", "hist_none": "Belum ada riwayat perubahan.", "hist_undo": "Urungkan", "hist_confirm": "Kembalikan jadwal ke keadaan sebelum perubahan ini?", "hist_done": "Jadwal dikembalikan.", "bk_title": "Cadangan & keamanan data", "bk_sub": "Sheet disalin otomatis ke Google Drive tiap malam (30 hari terakhir). Web tidak punya hapus permanen: jadwal hanya bisa dibatalkan dan dipulihkan.", "bk_now": "Cadangkan sekarang", "bk_dl": "Unduh semua data", "bk_open": "Buka folder Drive", "bk_last": "Cadangan terakhir: {at} ({n} salinan tersimpan). Jadwal tercatat: {a} aktif dari {r} baris.", "bk_never": "Belum ada cadangan tercatat. Jalankan pasangPemicuAgenda atau klik Cadangkan sekarang.", "bk_busy": "Membuat cadangan...", "bk_ok": "Cadangan dibuat: {x}", "bk_dling": "Menyiapkan data...", "bk_dled": "Data terunduh.", "rw_title": "Aktivitas terakhir", "rw_sub": "Setiap perubahan jadwal tercatat dan bisa diurungkan, termasuk perubahan yang datang dari Google Calendar.", "f_erem": "Pengingat email (maks 3)", "f_erem_hint": "Dikirim ke email lo di waktu itu. Pengingat di atas muncul sebagai notifikasi Google Calendar.", "f_travel": "Waktu tempuh (menit)", "f_tr_none": "Tidak perlu", "f_travel_hint": "Kalau diisi, lo dapat email \"OTW\" 15 menit sebelum jam berangkat.", "f_otw": "OTW jam {x}", "free_lbl": "Jam kosong hari itu (klik untuk pakai):", "free_none": "Tidak ada jam kosong hari itu.", "d_travel": "OTW", "d_erem": "Pengingat email", "d_otw_at": "berangkat {x} ({n} menit tempuh)", "free_pack": "Jam kosong H-1 (klik untuk pakai):"});
  Object.assign(I18N.en, {"sky_jadwal": "View schedule", "sky_surat": "Write a letter", "sky_next": "Next", "sky_none": "Nothing coming up", "sky_ag": "{n} items today", "sky_ag0": "Today is clear", "sky_su": "{n} recent letters", "sky_td": "{n} open to-dos"});
  Object.assign(I18N.en, {"iz_body_mc": "Dear {l},\n\nI am Noel Jacob Ottley, a student in {c}. I respectfully request to be excused from the class on {d} at {t}, as I will be on duty at the following event: {a}.\n\nI will catch up on the material and any assignments from that session. Thank you for your understanding.\n\nSincerely,\nNoel Jacob Ottley"});
  Object.assign(I18N.en, {"wg_title": "Phone widget", "wg_sub": "This web app cannot be a native phone widget. What works: your phone reads 'next schedule' from a secret link and a widget app shows it (Scriptable on iPhone, KWGT or HTTP Widget on Android). The guide is in widget-panduan.md.", "wg_url": "Widget link (secret, do not share)", "wg_copy": "Copy link", "wg_renew": "Create new link", "wg_how": "Anyone with this link can see your next 5 items (title, time, location). If it leaks, click Create new link and the old one stops working immediately.", "wg_on": "Widget is on.", "wg_off": "Widget is off. No link works.", "wg_enable": "Turn on widget", "wg_disable": "Turn off widget", "wg_copied": "Link copied.", "wg_renew_confirm": "Create a new link? Widgets using the old link stop until the new link is set.", "wg_nourl": "Link not available. Make sure the Web App was redeployed."});
  Object.assign(I18N.en, {"tab_stat": "Statistics", "tab_rekap": "Recap", "tab_cari": "Search", "tab_atur": "Settings", "prio_lbl": "Priority", "prio_Penting": "High", "prio_Sedang": "Medium", "prio_Rendah": "Low", "prio_only": "High priority only", "prio_none": "No high-priority items.", "share_btn": "Share", "share_title": "Share agenda", "share_wa": "WhatsApp", "share_copy": "Copy", "share_mail": "Send to email", "sh_today": "Today", "sh_tomorrow": "Tomorrow", "sh_week": "This week", "sh_nweek": "Next week", "sh_agenda": "Agenda", "sh_empty": "Nothing scheduled.", "sh_copied": "Text copied.", "sh_sending": "Sending email...", "sh_sent": "Sent to {to}.", "warn_title": "Needs attention", "warn_clash": "overlaps with", "warn_lunch": "no lunch break", "warn_dinner": "no dinner break", "warn_skip": "Skip", "warn_off": "Turn off meal-break warnings", "warn_more": "+{n} more", "warn_less": "Show less", "stat_title": "Statistics", "stat_sub": "Your schedule and to-dos at a glance, weekly or monthly.", "per_week": "Week", "per_month": "Month", "st_events": "Events", "st_hours": "Scheduled hours", "st_active": "Active days", "st_done": "To-dos done", "st_vs_prev": "vs last period", "st_busiest": "Busiest", "st_new": "new", "st_open": "{n} open", "st_late": "{n} overdue", "st_c_hours": "Scheduled hours per day", "st_c_hours_sub": "Total duration of events each day (excluding PUIS and packing).", "st_c_trend": "Daily trend", "st_c_trend_sub": "Events and completed to-dos per day.", "st_c_kind": "By type", "st_c_prio": "By priority", "st_none": "No data yet.", "st_pen_open": "{n} high-priority to-dos still open.", "rk_title": "Recap", "rk_sub": "Weekly or monthly summary of schedule and to-dos. Share or export it.", "rk_xlsx": "Excel", "rk_pdf": "PDF", "rk_sched": "Schedule", "rk_done": "Completed to-dos", "rk_open": "Open to-dos", "rk_none": "Nothing scheduled in this period.", "rk_none_done": "None yet.", "rk_none_open": "None.", "x_date": "Date", "x_day": "Day", "x_start": "Start", "x_end": "End", "x_title": "Title", "x_kind": "Type", "x_prio": "Priority", "x_loc": "Location", "x_status": "Status", "x_done": "Done", "x_open": "Open", "x_due": "Deadline", "cari_title": "Search", "cari_sub": "Search schedule, to-dos, contacts and notes at once.", "cari_ph": "Type at least 2 letters...", "cari_short": "Type at least 2 letters.", "cari_jadwal": "Schedule", "cari_none": "No results.", "cari_past": "past", "atur_title": "Settings", "atur_sub": "Personalization, start location, reminders, templates, widget and data backup.", "atur_meal": "Meal breaks", "atur_meal_sub": "Home warns you when events cover lunch (11:00-14:30) or dinner (17:30-20:30) with no 45-minute gap.", "atur_meal_on": "Enable meal-break warnings", "atur_rutin": "Routine reminders", "atur_rutin_sub": "Automatic email reminders (meals, water, etc.) at the times you set. Checked every 10 minutes.", "atur_rutin_on": "Enable routine reminders", "atur_add": "Add reminder", "at_saved": "Settings saved.", "at_max": "Maximum 8 reminders.", "atur_tpl": "Schedule templates", "atur_tpl_sub": "Created from the schedule form with \"Save template\".", "tpl_none": "No templates yet.", "tpl_del_confirm": "Delete template \"{x}\"?", "tpl_lbl": "Template", "tpl_save": "Save template", "tpl_none_opt": "Choose a template...", "tpl_prompt": "Template name:", "tpl_saved": "Template saved.", "a_f_packtime": "Packing time (day before)", "sem_btn": "Semester", "sem_title": "Semester", "sem_t_close": "Close semester", "sem_t_arc": "Archive", "sem_info": "Selected courses are archived. Past sessions and attendance records stay saved. Only sessions that have not happened yet are cancelled, and that can be undone from History.", "sem_name": "Semester name", "sem_do": "Close this semester", "sem_none": "No active courses.", "sem_pick": "Sessions: {p} past · {u} will be cancelled · Present {h} · Excused {i} · Sick {s} · Absent {a}", "sem_confirm": "Close {n} course(s) as \"{x}\"? Sessions that have not happened yet will be cancelled.", "sem_done": "{n} course(s) archived, {c} upcoming session(s) cancelled.", "sem_next": "New semester: pick the courses that continue. Lecturer, room and days are copied; adjust the times and period.", "sem_reuse": "Reuse", "sem_newc": "Add a new course", "sem_arc_none": "No archived semesters yet.", "sem_v_pick": "Pick at least one course.", "sem_v_name": "Enter a semester name.", "iz_title": "Clashes with classes", "iz_sub": "Student Ambassador activities that overlap a class. Mark as excused and email the lecturer.", "iz_clash": "{c} ({w}) clashes with {a}", "iz_mark": "Mark excused", "iz_mail": "Email lecturer", "iz_marked": "Attendance marked Excused.", "iz_subj": "Request for excused absence: {c} - {d}", "iz_body": "Dear {l},\n\nI am Noel Jacob Ottley, a student in {c}. I respectfully request to be excused from the class on {d} at {t}, as I will be on duty as a university Student Ambassador ({a}).\n\nI will catch up on the material and any assignments from that session. Thank you for your understanding.\n\nSincerely,\nNoel Jacob Ottley", "iz_lect": "Dear Sir/Madam", "f_trcalc": "Calculate automatically (Maps)", "trv_busy": "Calculating...", "trv_need": "Enter the location, date and start time first.", "trv_needhome": "No earlier item that day. Set your \"Home location\" in Settings to calculate from home.", "trv_from_prev": "From {x} ({l}): about {m} min ({k} km). Your gap is {g} min.", "trv_from_home": "From home location ({l}): about {m} min ({k} km).", "trv_tight": "Gap too short. You need about {n} min including a {b} min buffer.", "trv_after": "Next: {x} at {s} ({l}): about {m} min, gap {g} min.", "trv_after_tight": "Gap to the next event is too short. You need about {n} min including a {b} min buffer.", "trv_use": "Use {m} min", "trv_note": "Route estimate without live traffic.", "atur_trv": "Home location & travel time", "atur_trv_sub": "Used to calculate travel time when nothing is scheduled earlier that day.", "atur_home": "Home location (house / apartment)", "atur_buf": "Extra buffer (minutes)", "at_trv_saved": "Saved.", "td_f_dur": "Estimated work time (minutes)", "td_slots": "Suggest work times", "td_slots_need": "Set the deadline first; the web counts back from that date.", "td_slots_lbl": "Free slots before the deadline (tap to use):", "td_slots_none": "No free slots before the deadline. Try a shorter estimate.", "td_slots_past": "The deadline has passed.", "al_btn": "Set phone alarm", "al_time": "Alarm rings at", "al_android": "Open Clock app (Android)", "al_ics": "Download .ics (iPhone / Calendar)", "al_note_dep": "Set to your leave-by time. ", "al_note_start": "Set to 30 minutes before the start. ", "al_note_android": "A Clock alarm rings at that time on its next occurrence, so set it the night before or on the day. ", "al_note_far": "This item is more than 2 days away, so a Clock alarm is not a good fit yet. Use the .ics file, or set it the day before. ", "al_note_ics": "The .ics file adds an event with an alert at exactly that time in your phone Calendar (not the Clock app).", "f_remstrong": "Layered reminders (1 hour, 10 minutes, at start)", "rem_now": "At start", "hist_btn": "History", "hist_none": "No change history yet.", "hist_undo": "Undo", "hist_confirm": "Restore this item to how it was before this change?", "hist_done": "Item restored.", "bk_title": "Backups & data safety", "bk_sub": "The Sheet is copied to Google Drive every night (last 30 days). The web app has no permanent delete: items can only be cancelled and restored.", "bk_now": "Back up now", "bk_dl": "Download all data", "bk_open": "Open Drive folder", "bk_last": "Last backup: {at} ({n} copies kept). Schedule: {a} active of {r} rows.", "bk_never": "No backup recorded yet. Run pasangPemicuAgenda or click Back up now.", "bk_busy": "Backing up...", "bk_ok": "Backup created: {x}", "bk_dling": "Preparing data...", "bk_dled": "Data downloaded.", "rw_title": "Recent activity", "rw_sub": "Every schedule change is logged and can be undone, including changes that came from Google Calendar.", "f_erem": "Email reminders (max 3)", "f_erem_hint": "Sent to your email at that time. The reminders above show up as Google Calendar notifications.", "f_travel": "Travel time (minutes)", "f_tr_none": "Not needed", "f_travel_hint": "If set, you get a \"leave now\" email 15 minutes before your departure time.", "f_otw": "Leave by {x}", "free_lbl": "Free slots that day (tap to use):", "free_none": "No free slots that day.", "d_travel": "Leave by", "d_erem": "Email reminders", "d_otw_at": "leave {x} ({n} min travel)", "free_pack": "Free slots the day before (tap to use):"});
  Object.assign(I18N.id, {"say_btn": "Bacakan", "pr_eng": "Mesin suara", "pr_eng_el": "Jarvis (ElevenLabs)", "pr_eng_hp": "Suara HP", "pr_eng_off": "Jarvis belum aktif di server (kunci ElevenLabs belum dipasang atau ditolak), jadi memakai suara HP.", "pr_eng_use": "Terpakai bulan ini: {u} dari {l} karakter. Teks yang sama tersimpan di perangkat dan tidak dihitung lagi.", "pr_why_quota": "Jatah karakter bulan ini habis, memakai suara HP sampai bulan depan.", "pr_why_busy": "ElevenLabs sedang sibuk, memakai suara HP kali ini.", "pr_why_net": "Tidak tersambung ke server, memakai suara HP kali ini.", "pr_why_error": "ElevenLabs gagal merespons, memakai suara HP kali ini.", "pr_why_too_long": "Kalimat terlalu panjang untuk Jarvis, memakai suara HP.", "pr_why_off": "Kunci ElevenLabs belum dipasang, memakai suara HP.", "pr_why_key": "Kunci ElevenLabs ditolak, memakai suara HP.", "pr_why_plan": "Paket ElevenLabs tidak mengizinkan suara ini lewat API. Coba suara bawaan lain, sementara memakai suara HP.", "pr_why_voice": "Voice ID tidak ditemukan, memakai suara HP.", "pr_title": "Personalisasi", "pr_sub": "Tampilan dan sapaan. Disimpan di perangkat ini, jadi HP dan laptop boleh berbeda.", "pr_call": "Dipanggil", "pr_call_ph": "Kosongkan untuk pakai nama depan", "pr_accent": "Warna aksen", "pr_ac_blue": "Biru", "pr_ac_green": "Hijau", "pr_ac_amber": "Jingga", "pr_ac_graphite": "Grafit", "pr_hero": "Kartu atas Beranda", "pr_h_orbit": "Orbit", "pr_h_garis": "Garis hari", "pr_h_polos": "Polos", "pr_welcome": "Layar pembuka dengan sapaan suara saat app dibuka (paling sering sekali tiap 3 jam)", "pr_voice": "Suara", "pr_voice_auto": "Otomatis", "pr_voice_id": "Bahasa Indonesia", "pr_voice_en": "Bahasa Inggris", "pr_voice_other": "Bahasa lain", "pr_voice_none": "HP ini belum punya suara Bahasa Indonesia. Pasang dari Pengaturan HP > Output teks-ke-ucapan, lalu buka ulang app.", "pr_voice_unsup": "Browser ini tidak mendukung suara. Layar pembuka tetap tampil tanpa suara.", "pr_rate": "Kecepatan", "pr_test": "Coba dengar", "pr_test_fail": "Suara tidak bisa diputar di browser ini.", "pr_calm": "Kurangi gerakan (matikan animasi)", "pr_local": "Pilihan di kartu ini hanya berlaku di perangkat yang sedang dipakai.", "w_go": "Masuk", "w_hint": "Ketuk di mana saja", "w_loading": "Memuat agenda...", "w_none": "Hari ini belum ada agenda.", "w_more": "+{n} lainnya", "dl_today": "Hari ini", "dl_none": "Tidak ada agenda terjadwal hari ini.", "dl_next": "Berikutnya", "dl_live": "Sedang berlangsung", "now_live": "Sedang berlangsung · sampai {x}"});
  Object.assign(I18N.en, {"say_btn": "Read aloud", "pr_eng": "Voice engine", "pr_eng_el": "Jarvis (ElevenLabs)", "pr_eng_hp": "Phone voice", "pr_eng_off": "Jarvis is not active on the server (ElevenLabs key missing or rejected), so the phone voice is used.", "pr_eng_use": "Used this month: {u} of {l} characters. Repeated text is saved on this device and not counted again.", "pr_why_quota": "This month's character allowance is used up; using the phone voice until next month.", "pr_why_busy": "ElevenLabs is busy; using the phone voice this time.", "pr_why_net": "Cannot reach the server; using the phone voice this time.", "pr_why_error": "ElevenLabs did not respond; using the phone voice this time.", "pr_why_too_long": "Sentence too long for Jarvis; using the phone voice.", "pr_why_off": "ElevenLabs key not set; using the phone voice.", "pr_why_key": "ElevenLabs key rejected; using the phone voice.", "pr_why_plan": "The ElevenLabs plan does not allow this voice through the API. Try another premade voice; using the phone voice for now.", "pr_why_voice": "Voice ID not found; using the phone voice.", "pr_title": "Personalization", "pr_sub": "Look and greeting. Saved on this device, so phone and laptop can differ.", "pr_call": "Call me", "pr_call_ph": "Leave empty to use your first name", "pr_accent": "Accent colour", "pr_ac_blue": "Blue", "pr_ac_green": "Green", "pr_ac_amber": "Amber", "pr_ac_graphite": "Graphite", "pr_hero": "Top card on Home", "pr_h_orbit": "Orbit", "pr_h_garis": "Day line", "pr_h_polos": "Plain", "pr_welcome": "Opening screen with a spoken greeting when the app opens (at most once every 3 hours)", "pr_voice": "Voice", "pr_voice_auto": "Automatic", "pr_voice_id": "Indonesian", "pr_voice_en": "English", "pr_voice_other": "Other languages", "pr_voice_none": "This phone has no voice for this language. Install one in phone Settings > Text-to-speech output, then reopen the app.", "pr_voice_unsup": "This browser does not support speech. The opening screen still shows, without sound.", "pr_rate": "Speed", "pr_test": "Listen", "pr_test_fail": "Speech cannot be played in this browser.", "pr_calm": "Reduce motion (turn off animations)", "pr_local": "Choices on this card only apply to the device you are using.", "w_go": "Enter", "w_hint": "Tap anywhere", "w_loading": "Loading agenda...", "w_none": "No events today.", "w_more": "+{n} more", "dl_today": "Today", "dl_none": "No scheduled events today.", "dl_next": "Next", "dl_live": "Happening now", "now_live": "Happening now · until {x}"});
  Object.assign(I18N.id, { trv_mode: 'Naik apa?', trm_car: 'Mobil pribadi', trm_car_grab: 'Mobil (Grab/taksi online)', trm_motor: 'Motor pribadi', trm_motor_grab: 'Motor (Grab/ojek online)', trm_transit: 'Transportasi umum (bus/kereta)', trm_walk: 'Jalan kaki', trv_wait: 'Sudah termasuk perkiraan tunggu jemput {n} menit.', trv_motor_note: 'Maps tidak punya mode motor. Waktu motor dihitung 80% dari waktu mobil (asumsi).', trv_board: 'naik di {a}{at}', trv_alight: 'turun di {b}', trv_stops: '{n} perhentian', trv_leave_at: 'Berangkat dari asal sekitar {x} supaya sampai tepat waktu.', trv_to_notes: 'Tambah rincian ke Catatan', trv_added: 'Sudah masuk Catatan' });
  Object.assign(I18N.en, { trv_mode: 'How are you going?', trm_car: 'Own car', trm_car_grab: 'Car (ride-hailing/taxi)', trm_motor: 'Own motorbike', trm_motor_grab: 'Motorbike (ride-hailing)', trm_transit: 'Public transport (bus/train)', trm_walk: 'Walking', trv_wait: 'Includes an estimated {n} min wait for pickup.', trv_motor_note: 'Maps has no motorbike mode. Motorbike time is 80% of car time (assumption).', trv_board: 'board at {a}{at}', trv_alight: 'get off at {b}', trv_stops: '{n} stops', trv_leave_at: 'Leave your start point around {x} to arrive on time.', trv_to_notes: 'Add details to Notes', trv_added: 'Added to Notes' });
  Object.assign(I18N.id, { trv_nojam: '(durasi biasa {b} menit)', trv_note_traffic: 'Sudah memperhitungkan perkiraan lalu lintas pada jam berangkat. Tetap perkiraan, kondisi nyata bisa beda.' });
  Object.assign(I18N.en, { trv_nojam: '(usual {b} min)', trv_note_traffic: 'Includes estimated traffic for the departure time. Still an estimate; real conditions may differ.' });
  Object.assign(I18N.id, { st_c_load: 'Beban per hari', st_c_load_sub: 'Jam acara ditambah perkiraan waktu di jalan (pulang-pergi). Merah = 8 jam atau lebih.', st_incl_travel: '{x} di jalan', st_travel_tot: 'Perkiraan total di jalan: {x} (waktu tempuh dikali dua).', st_heavy: '{n} hari padat (8 jam atau lebih): {x}. Pertimbangkan geser atau tolak acara di hari itu.', st_heavy_none: 'Tidak ada hari yang terlalu padat.', st_light: 'Hari terlonggar ke depan: {d} ({x}). Cocok untuk acara baru.', st_free: 'kosong', st_streak: '{n} hari berturut-turut ada acara tanpa hari kosong. Sisakan satu hari untuk istirahat.' });
  Object.assign(I18N.en, { st_c_load: 'Daily load', st_c_load_sub: 'Event hours plus estimated travel time (round trip). Red = 8 hours or more.', st_incl_travel: '{x} travelling', st_travel_tot: 'Estimated total travelling: {x} (travel time doubled).', st_heavy: '{n} heavy days (8 hours or more): {x}. Consider moving or declining events on those days.', st_heavy_none: 'No overly heavy days.', st_light: 'Lightest upcoming day: {d} ({x}). Good for a new event.', st_free: 'empty', st_streak: '{n} days in a row with events and no empty day. Keep one day for rest.' });

  function t(key, vars) {
    var s = (I18N[state.lang] && I18N[state.lang][key]) || I18N.id[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace('{' + k + '}', vars[k]); });
    return s;
  }

  function applyLang() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (e) { e.placeholder = t(e.getAttribute('data-i18n-ph')); });
    $('btn-lang').textContent = state.lang === 'id' ? 'EN' : 'ID';
    renderGoogleButton();
    if (state.session && !$('view-app').hidden) { renderConn(lastPing); renderDash(lastDash); renderJadwal(); if (!$('sheet').hidden) buildForm(formState); renderSuratLang(); renderNotes(); renderHist(); setUploadLabel(); renderUps(); renderCal(); renderKelas(); renderAmb(); renderMc(); renderMeeting(); renderTodo(); (function () { var tl = document.querySelector('.tab[data-tab="' + tab + '"] span'); if (tl) $('top-tab').textContent = tl.textContent; })(); renderKontak(); renderPk(); renderQueue(); renderRsvp(); renderPlusLang(); jvChips(); }
  }

  function setLang(l) {
    state.lang = l === 'en' ? 'en' : 'id';
    lsSet(KEY_LANG, state.lang);
    var sv = lsGet('ottley.view');
    calMode = 'week';
    setViewUi();
    applyLang();
  }

  // ---------- pesan ----------
  function say(id, text, cls) {
    var el = $(id);
    el.textContent = text || '';
    el.className = 'msg' + (cls ? ' ' + cls : '');
  }

  function errText(e) {
    var key = 'err_' + (e && e.code);
    if (e && e.code === 'server_error' && e.message) return e.message;
    if (e && I18N.id[key]) return t(key, { email: (e && e.email) || '' });
    return (e && e.message) || t('err_server_error');
  }

  // ---------- tampilan ----------
  function show(view) {
    ['view-boot', 'view-login', 'view-app'].forEach(function (v) { $(v).hidden = (v !== view); });
    $('nav').hidden = view !== 'view-app';
    $('btn-menu').hidden = view !== 'view-app'; if (view !== 'view-app') setMenu(false);
    document.body.classList.toggle('in-app', view === 'view-app');
  }

  function configOk() {
    return CFG.GOOGLE_CLIENT_ID && CFG.API_URL && !/ISI-/.test(CFG.GOOGLE_CLIENT_ID) && !/ISI-/.test(CFG.API_URL);
  }

  // ---------- API ----------
  function api(action, payload) {
    var body = JSON.stringify(Object.assign({ action: action, token: state.session ? state.session.token : undefined }, payload || {}));
    // text/plain = "simple request": tidak ada preflight CORS, yang tidak didukung Apps Script
    var readOnly = /(List|Range|Get|Check|Free|Info|Slots|Travel|ping|dashboard|bentrok|statistik|rekap|cari)$/.test(action) || action === 'ping' || action === 'dashboard';
    var once = function () {
      var ctl = window.AbortController ? new AbortController() : null, to = ctl ? setTimeout(function () { ctl.abort(); }, 40000) : 0;
      return fetch(CFG.API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body, signal: ctl ? ctl.signal : undefined })
        .then(function (r) { clearTimeout(to); return r; }, function (e) { clearTimeout(to); throw e; });
    };
    // Bacaan boleh diulang sekali kalau gagal (Apps Script kadang lambat saat "dingin"); simpan/kirim tidak pernah diulang otomatis.
    return (readOnly ? once().catch(function () { return once(); }) : once())
      .catch(function () { throw { code: 'network' }; })
      .then(function (res) { return res.json().catch(function () { throw { code: 'bad_response' }; }); })
      .then(function (json) {
        if (!json || json.ok !== true) throw { code: json && json.error, message: json && json.message, email: json && json.email };
        return json.data;
      });
  }

  // ---------- sesi ----------
  function loadSession() {
    try {
      var s = JSON.parse(lsGet(KEY_SESSION) || 'null');
      if (s && s.token && s.expiresAt > Date.now()) return s;
    } catch (e) { /* abaikan */ }
    return null;
  }

  function logout(msg) {
    state.session = null;
    try { Object.keys(window.localStorage).forEach(function (k) { if (k.indexOf('ottley.dash.') === 0) window.localStorage.removeItem(k); }); } catch (e) { /* abaikan */ }
    lastPing = null; lastDash = null; jData = null; calData = null; calCache = {}; kData = null; kSess = {}; kLibur = null; aData = null; mData = null; mcData = null; wgData = null; tdData = null; warnData = null; stData = null; rkData = null; cariData = null; atData = null; tplData = null; warnAt = 0; cData = null; sQ = null; rvData = null; sCtx = null; nData = null; sHist = null; sHistStale = true; sMode = 'list'; closeDetail(); closeMail(); closeForm(); closeNote(); resetSurat(true);
    lsDel(KEY_SESSION);
    if (window.google && google.accounts && google.accounts.id) google.accounts.id.disableAutoSelect();
    show('view-login');
    say('login-msg', msg || '', msg ? 'err' : '');
    renderGoogleButton();
  }

  // ---------- login Google ----------
  var googleReady = false;

  function initGoogle() {
    if (!window.google || !google.accounts || !google.accounts.id) { setTimeout(initGoogle, 200); return; }
    google.accounts.id.initialize({ client_id: CFG.GOOGLE_CLIENT_ID, callback: onCredential, auto_select: false, ux_mode: 'popup' });
    googleReady = true;
    renderGoogleButton();
  }

  function renderGoogleButton() {
    if (!googleReady || $('view-login').hidden) return;
    var box = $('gbtn');
    box.innerHTML = '';
    google.accounts.id.renderButton(box, { theme: 'outline', size: 'large', shape: 'pill', text: 'signin_with', width: 280, locale: state.lang });
  }

  function onCredential(resp) {
    if (state.busy) return;
    state.busy = true;
    say('login-msg', t('signing_in'));
    api('login', { credential: resp.credential })
      .then(function (data) {
        state.session = { token: data.token, expiresAt: data.expiresAt, user: data.user };
        lsSet(KEY_SESSION, JSON.stringify(state.session));
        say('login-msg', '');
        enterApp();
      })
      .catch(function (e) { say('login-msg', errText(e), 'err'); })
      .then(function () { state.busy = false; });
  }

  // ---------- halaman utama ----------
  var lastPing = null, lastDash = null;

  function enterApp() {
    var u = state.session.user || {};
    welcomeShow();
    voiceLoad();
    $('who-name').textContent = u.name || u.email || '';
    $('who-email').textContent = u.email || '';
    var pic = $('who-pic');
    if (u.picture) { pic.src = u.picture; pic.hidden = false; } else { pic.hidden = true; }
    show('view-app');
    switchTab('home');
    refresh();
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  var MONTHS = {
    id: ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  };
  var DAYS = {
    id: ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'],
    en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  };

  // ymd = 'YYYYMMDD'
  function dayLabel(ymd) {
    var y = +ymd.slice(0, 4), m = +ymd.slice(4, 6), d = +ymd.slice(6, 8);
    var wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    return DAYS[state.lang][wd] + ', ' + d + ' ' + MONTHS[state.lang][m - 1] + ' ' + y;
  }

  function addDaysYmd(isoDate, n) {
    var p = isoDate.split('-');
    var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + n));
    return d.getUTCFullYear() + ('0' + (d.getUTCMonth() + 1)).slice(-2) + ('0' + d.getUTCDate()).slice(-2);
  }

  function safeUrl(u) { return /^https:\/\//i.test(u || '') ? u : ''; }

  // Satu hari = tanggal besar di margin (seperti buku agenda) + daftar acara di sebelahnya
  function dayBlock(ymd, todayYmd, tomorrowYmd) {
    var y = +ymd.slice(0, 4), m = +ymd.slice(4, 6), d = +ymd.slice(6, 8);
    var wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    var box = el('div', 'day' + (ymd === todayYmd ? ' is-today' : ''));
    var left = el('div', 'day-l');
    left.appendChild(el('div', 'day-num', String(d)));
    left.appendChild(el('div', 'day-mon', MONTHS[state.lang][m - 1].slice(0, 3)));
    var body = el('div', 'day-r');
    var h = el('div', 'day-h');
    h.appendChild(el('b', '', DAYS[state.lang][wd] + (y !== wibNow().getFullYear() ? ' ' + y : '')));
    if (ymd === todayYmd) h.appendChild(el('span', 'tag', t('today')));
    else if (ymd === tomorrowYmd) h.appendChild(el('span', 'tag', t('tomorrow')));
    body.appendChild(h);
    box.appendChild(left); box.appendChild(body);
    return { box: box, body: body };
  }

  // Jam dinding WIB (Asia/Jakarta), apa pun zona waktu perangkatnya
  function wibNow() { return new Date(Date.now() + (7 * 60 + new Date().getTimezoneOffset()) * 60000); }

  function greetWord() {
    var h = wibNow().getHours();
    var k = h >= 4 && h < 11 ? 'pagi' : h >= 11 && h < 15 ? 'siang' : h >= 15 && h < 18 ? 'sore' : 'malam';
    return t('hello_' + k);
  }


  // ---------- personalisasi (disimpan per perangkat) ----------
  var KEY_PREF = 'ottley.pref', KEY_WELCOME = 'ottley.welcome.at', KEY_FOLDS = 'ottley.folds', WELCOME_GAP = 3 * 3600 * 1000;
  var pref = {}, welcomeOpen = false;
  var ACCENTS = [['blue', '#0a6cff', 'pr_ac_blue'], ['green', '#0d7a57', 'pr_ac_green'], ['amber', '#b84d08', 'pr_ac_amber'], ['graphite', '#2f3a4d', 'pr_ac_graphite']];
  var HEROES = [['orbit', 'pr_h_orbit'], ['garis', 'pr_h_garis'], ['polos', 'pr_h_polos']];
  function prefLoad() { try { pref = JSON.parse(window.localStorage.getItem(KEY_PREF) || '{}') || {}; } catch (e) { pref = {}; } if (typeof pref !== 'object') pref = {}; }
  function prefSave() { try { window.localStorage.setItem(KEY_PREF, JSON.stringify(pref)); } catch (e) { /* abaikan */ } }
  function prefApply() {
    var r = document.documentElement;
    if (pref.accent && pref.accent !== 'blue') r.setAttribute('data-accent', pref.accent); else r.removeAttribute('data-accent');
    if (pref.hero && pref.hero !== 'orbit') r.setAttribute('data-hero', pref.hero); else r.removeAttribute('data-hero');
    if (pref.calm) r.setAttribute('data-motion', 'off'); else r.removeAttribute('data-motion');
  }
  function callName() {
    var c = String(pref.call || '').replace(/\s+/g, ' ').trim();
    if (c) return c;
    var u = (state.session && state.session.user) || {};
    var first = String(u.name || '').split(/\s+/)[0];
    return !first || /^ottley$/i.test(first) ? '' : first;
  }
  function isLiveNow(it, todayYmd) {
    if (it.status !== 'Aktif' || it.allDay || it.ymd !== todayYmd || !it.start) return false;
    var w = wibNow(), hm = ('0' + w.getHours()).slice(-2) + ':' + ('0' + w.getMinutes()).slice(-2);
    return it.start <= hm && (it.end || it.start) >= hm;
  }

  // ---------- suara (suara teks-ke-ucapan bawaan HP) ----------
  function ttsOk() { return typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined'; }
  function voiceList() { try { return (window.speechSynthesis.getVoices() || []).slice(); } catch (e) { return []; } }
  function pickVoice() {
    if (!ttsOk()) return null;
    var list = voiceList(), i;
    if (pref.voice) for (i = 0; i < list.length; i++) if (list[i].voiceURI === pref.voice) return list[i];
    var pre = state.lang === 'en' ? 'en' : 'id';
    for (i = 0; i < list.length; i++) if (String(list[i].lang || '').toLowerCase().replace('_', '-').indexOf(pre) === 0) return list[i];
    return null;
  }
  function speakText(text) {
    if (!ttsOk() || !text) return false;
    try {
      var ss = window.speechSynthesis; stopSpeech();
      var u = new window.SpeechSynthesisUtterance(text), v = pickVoice();
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = state.lang === 'en' ? 'en-US' : 'id-ID';
      u.rate = pref.rate || 1;
      ss.speak(u);
      return true;
    } catch (e) { return false; }
  }
  // ---------- suara Jarvis (ElevenLabs lewat server; kunci tidak pernah ada di web) ----------
  var KEY_VINFO = 'ottley.voice.info', KEY_TTS = 'ottley.tts.', TTS_KEEP = 20;
  var voiceSrv = null, ttsAudio = null, welcomePre = null, ttsWhy = '';
  var voiceP = null;
  function voiceLoad() {
    if (!voiceSrv) { try { voiceSrv = JSON.parse(window.localStorage.getItem(KEY_VINFO) || 'null'); } catch (e) { voiceSrv = null; } }
    if (voiceP) return voiceP;
    voiceP = api('voiceInfo').then(function (d) {
      voiceSrv = d || null;
      try { window.localStorage.setItem(KEY_VINFO, JSON.stringify(voiceSrv)); } catch (e) { /* abaikan */ }
      persEngine();
      return voiceSrv;
    }, function () { return voiceSrv; }).then(function (v) { voiceP = null; return v; });
    return voiceP;
  }
  function engineOn() { return pref.engine !== 'hp' && !!(voiceSrv && voiceSrv.on) && typeof window.Audio !== 'undefined'; }
  function h32(s) { var h = 5381, i; for (i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function ttsClean(text) { return String(text || '').replace(/[•·\n]+/g, '. ').replace(/\s+/g, ' ').trim(); }
  function ttsCacheKey(text) { return KEY_TTS + h32((voiceSrv && voiceSrv.voice || '') + '|' + text); }
  function ttsCacheGet(text) {
    try {
      var o = JSON.parse(window.localStorage.getItem(ttsCacheKey(text)) || 'null');
      return o && o.x === text && o.a ? o.a : null;
    } catch (e) { return null; }
  }
  function ttsCachePut(text, b64) {
    try {
      var ks = Object.keys(window.localStorage).filter(function (k) { return k.indexOf(KEY_TTS) === 0; });
      if (ks.length >= TTS_KEEP) {
        ks.map(function (k) { var t0 = 0; try { t0 = JSON.parse(window.localStorage.getItem(k)).t || 0; } catch (e) { /* abaikan */ } return [k, t0]; })
          .sort(function (a, b) { return a[1] - b[1]; }).slice(0, ks.length - TTS_KEEP + 1).forEach(function (x) { window.localStorage.removeItem(x[0]); });
      }
      window.localStorage.setItem(ttsCacheKey(text), JSON.stringify({ t: Date.now(), x: text, a: b64 }));
    } catch (e) { /* penyimpanan penuh: abaikan, audio tetap diputar */ }
  }
  // Resolve ke base64 mp3, atau null (lalu pemanggil memakai suara HP). Tidak pernah reject.
  function getVoiceAudio(text) {
    ttsWhy = '';
    if (!engineOn()) return Promise.resolve(null);
    var tx = ttsClean(text);
    if (!tx) return Promise.resolve(null);
    if (tx.length > (voiceSrv.maxChars || 160)) { ttsWhy = 'too_long'; return Promise.resolve(null); }
    var hit = ttsCacheGet(tx);
    if (hit) return Promise.resolve(hit);
    return api('voiceSpeak', { text: tx }).then(function (r) {
      if (r && r.audio) {
        ttsCachePut(tx, r.audio);
        if (voiceSrv && typeof r.used === 'number') { voiceSrv.used = r.used; persEngine(); }
        return r.audio;
      }
      ttsWhy = (r && r.reason) || 'error';
      if (/^(off|key|plan|voice)$/.test(ttsWhy) && voiceSrv) { voiceSrv.on = false; persEngine(); }
      if (ttsWhy === 'quota' && voiceSrv) { if (r.used != null) voiceSrv.used = r.used; persEngine(); }
      return null;
    }, function () { ttsWhy = 'net'; return null; });
  }
  function stopSpeech() {
    try { if (ttsAudio) { ttsAudio.pause(); ttsAudio = null; } } catch (e) { /* abaikan */ }
    try { if (ttsOk()) window.speechSynthesis.cancel(); } catch (e) { /* abaikan */ }
  }
  function playVoice(b64, fallbackText) {
    try {
      stopSpeech();
      var a = new window.Audio('data:audio/mpeg;base64,' + b64);
      a.playbackRate = pref.rate || 1; ttsAudio = a;
      var pr = a.play();
      if (pr && pr.catch) pr.catch(function () { if (ttsAudio === a) { ttsAudio = null; speakText(fallbackText); } });
      return true;
    } catch (e) { return speakText(fallbackText); }
  }
  // Ucapkan lewat Jarvis kalau aktif dan boleh, kalau tidak lewat suara HP. done(true/false) dipanggil sekali.
  function speakAny(text, done) {
    var cb = typeof done === 'function' ? done : function () {};
    if (!engineOn()) { cb(speakText(text)); return; }
    var tx = ttsClean(text);
    getVoiceAudio(tx).then(function (b64) { if (b64) cb(playVoice(b64, tx)); else cb(speakText(tx)); });
  }
  function greetText() { var c = callName(); return greetWord() + (c ? ', ' + c : '') + '.'; }

  // ---------- hero "Garis hari": satu garis dari pagi sampai malam dengan acara hari ini ----------
  function hmMin(s) { var p = String(s || '').split(':'); return p.length > 1 && !isNaN(+p[0]) ? (+p[0]) * 60 + (+p[1]) : null; }
  function pad2(n) { return ('0' + n).slice(-2); }
  function renderDayline() {
    var box = $('dayline');
    if (!box || document.documentElement.getAttribute('data-hero') !== 'garis') return;
    var data = lastDash, w = wibNow(), nowM = w.getHours() * 60 + w.getMinutes(), evs = [];
    if (data && data.agenda) {
      var ty = data.today.replace(/-/g, '');
      evs = data.agenda.filter(function (x) { return x.ymd === ty && x.status === 'Aktif' && !x.allDay && hmMin(x.start) != null; })
        .map(function (x) { var s = hmMin(x.start), e = hmMin(x.end); if (e == null || e <= s) e = s + 60; return { s: s, e: e, title: x.title, start: x.start }; })
        .sort(function (a, b) { return a.s - b.s; });
    }
    var lo = 360, hi = 1320;
    evs.forEach(function (x) { lo = Math.min(lo, Math.floor(x.s / 60) * 60); hi = Math.max(hi, Math.ceil(x.e / 60) * 60); });
    hi = Math.min(hi, 1440); if (hi - lo < 360) hi = Math.min(1440, lo + 360);
    var span = hi - lo;
    box.innerHTML = '';
    var head = el('div', 'dl-head'); head.appendChild(el('b', '', t('dl_today'))); head.appendChild(el('span', '', pad2(lo / 60) + ':00 – ' + pad2(hi / 60 % 24) + ':00')); box.appendChild(head);
    var tr = el('div', 'dl-track');
    evs.forEach(function (x) {
      var sg = el('i', 'dl-seg' + (x.e < nowM ? ' past' : ''));
      sg.style.left = ((x.s - lo) / span * 100) + '%'; sg.style.width = ((x.e - x.s) / span * 100) + '%'; sg.title = x.start + ' ' + x.title;
      tr.appendChild(sg);
    });
    if (nowM >= lo && nowM <= hi) { var nw = el('u', 'dl-now'); nw.style.left = ((nowM - lo) / span * 100) + '%'; tr.appendChild(nw); }
    box.appendChild(tr);
    var hrs = el('div', 'dl-hours');
    for (var i = 0; i <= 4; i++) hrs.appendChild(el('span', '', pad2(Math.round((lo + span * i / 4) / 60) % 24)));
    box.appendChild(hrs);
    var cur = null, nxt = null;
    evs.forEach(function (x) { if (x.s <= nowM && x.e >= nowM && !cur) cur = x; if (x.s > nowM && !nxt) nxt = x; });
    var cap = el('p', 'dl-cap');
    if (cur) { cap.appendChild(document.createTextNode(t('dl_live') + ' ')); cap.appendChild(el('b', '', cur.title)); }
    else if (nxt) { cap.appendChild(document.createTextNode(t('dl_next') + ' ' + nxt.start + ' ')); cap.appendChild(el('b', '', nxt.title)); }
    else cap.textContent = t('dl_none');
    box.appendChild(cap);
  }

  // ---------- layar pembuka + sapaan suara ----------
  function welcomeDue() {
    if (pref.welcome === false) return false;
    var last = 0; try { last = +window.localStorage.getItem(KEY_WELCOME) || 0; } catch (e) { /* abaikan */ }
    return Date.now() - last > WELCOME_GAP;
  }
  function welcomeShow() {
    var w = $('welcome');
    if (!w || welcomeOpen || !welcomeDue()) return;
    try { window.localStorage.setItem(KEY_WELCOME, String(Date.now())); } catch (e) { /* abaikan */ }
    var now = wibNow();
    $('w-date').textContent = DAYS[state.lang][now.getDay()] + ', ' + now.getDate() + ' ' + MONTHS[state.lang][now.getMonth()] + ' ' + now.getFullYear();
    $('w-hello').textContent = greetText();
    $('w-clock').textContent = pad2(now.getHours()) + ':' + pad2(now.getMinutes());
    var ag = $('w-ag'); ag.innerHTML = ''; var li = el('li', 'w-none'); li.appendChild(el('span', '', t('w_loading'))); ag.appendChild(li);
    w.classList.remove('out'); w.hidden = false; document.body.classList.add('w-open'); welcomeOpen = true;
    if (lastDash) welcomeFill(lastDash);
    welcomePrefetch();
    setTimeout(function () { try { $('w-go').focus(); } catch (e) { /* abaikan */ } }, 50);
  }
  function welcomeFill(data) {
    if (!welcomeOpen || !data || !data.agenda) return;
    var ty = data.today.replace(/-/g, ''), w = wibNow(), hm = pad2(w.getHours()) + ':' + pad2(w.getMinutes());
    var list = data.agenda.filter(function (x) { return x.ymd === ty && x.status === 'Aktif' && (x.allDay || (x.end || x.start) >= hm); })
      .sort(function (a, b) { return (a.allDay ? '' : a.start || '').localeCompare(b.allDay ? '' : b.start || ''); });
    var ag = $('w-ag'); ag.innerHTML = '';
    if (!list.length) { var z = el('li', 'w-none'); z.appendChild(el('span', '', t('w_none'))); ag.appendChild(z); return; }
    list.slice(0, 4).forEach(function (x) {
      var li = el('li'); li.appendChild(el('time', '', x.allDay ? t('allday') : x.start)); li.appendChild(el('span', '', x.title)); ag.appendChild(li);
    });
    if (list.length > 4) { var m = el('li', 'w-none'); m.appendChild(el('span', '', t('w_more', { n: list.length - 4 }))); ag.appendChild(m); }
  }
  // Audio sapaan diambil dulu selagi layar sambutan tampil, supaya saat diketuk bisa langsung bunyi.
  function welcomePrefetch() {
    var tx = ttsClean(greetText()), me = { text: tx, b64: null, p: null };
    welcomePre = me;
    function go() {
      if (!welcomeOpen || welcomePre !== me || me.p || !engineOn()) return;
      me.p = getVoiceAudio(tx).then(function (b) { me.b64 = b; return b; });
    }
    var p = voiceLoad(); // isi dari cache lokal langsung tersedia; server menyusul
    go(); p.then(go);
  }
  function welcomeSpeak() {
    var tx = ttsClean(greetText()), pre = welcomePre && welcomePre.text === tx ? welcomePre : null;
    if (!engineOn()) { speakText(tx); return; }
    if (pre && pre.b64) { playVoice(pre.b64, tx); return; }       // sudah siap: bunyi seketika
    var waiting = pre && pre.p ? pre.p : getVoiceAudio(tx), done = false;
    var to = setTimeout(function () { if (!done) { done = true; speakText(tx); } }, 3000); // terlalu lama: pakai suara HP
    waiting.then(function (b) { if (done) return; done = true; clearTimeout(to); if (b) playVoice(b, tx); else speakText(tx); });
  }
  function welcomeEnter() {
    if (!welcomeOpen) return;
    welcomeOpen = false;
    welcomeSpeak(); // dipanggil langsung dari ketukan, supaya browser mengizinkan suara
    var w = $('welcome'); w.classList.add('out'); document.body.classList.remove('w-open');
    setTimeout(function () { w.hidden = true; w.classList.remove('out'); }, 560);
  }
  function welcomeInit() {
    var w = $('welcome'); if (!w) return;
    w.addEventListener('click', welcomeEnter);
    document.addEventListener('keydown', function (e) { if (welcomeOpen && (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); welcomeEnter(); } });
  }

  // ---------- Pengaturan: Personalisasi + bagian lipat ----------
  function persRadios(box, items, cur, onPick, mk) {
    box.innerHTML = '';
    items.forEach(function (it) {
      var b = mk(it); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', it[0] === cur ? 'true' : 'false');
      b.addEventListener('click', function () { onPick(it[0]); persRadios(box, items, it[0], onPick, mk); });
      box.appendChild(b);
    });
  }
  function persVoices() {
    var sel = $('pr-voice'), note = $('pr-voice-note'), box = $('pr-voicebox');
    if (!sel) return;
    if (!ttsOk()) { sel.innerHTML = ''; sel.disabled = true; $('pr-test').disabled = true; note.textContent = t('pr_voice_unsup'); return; }
    sel.disabled = false; $('pr-test').disabled = false;
    var list = voiceList(), pre = state.lang === 'en' ? 'en' : 'id';
    var mine = list.filter(function (v) { return String(v.lang || '').toLowerCase().replace('_', '-').indexOf(pre) === 0; });
    var other = list.filter(function (v) { return mine.indexOf(v) < 0; });
    sel.innerHTML = '';
    var o0 = el('option', '', t('pr_voice_auto')); o0.value = ''; sel.appendChild(o0);
    function grp(label, arr) {
      if (!arr.length) return;
      var g = document.createElement('optgroup'); g.label = label;
      arr.forEach(function (v) { var o = el('option', '', v.name + ' (' + v.lang + ')'); o.value = v.voiceURI; g.appendChild(o); });
      sel.appendChild(g);
    }
    grp(t(pre === 'id' ? 'pr_voice_id' : 'pr_voice_en'), mine); grp(t('pr_voice_other'), other);
    sel.value = pref.voice && list.some(function (v) { return v.voiceURI === pref.voice; }) ? pref.voice : '';
    note.textContent = mine.length ? '' : t('pr_voice_none');
    if (box) box.hidden = false;
  }
  function persEngine() {
    var box = $('pr-engine'); if (!box) return;
    var cur = pref.engine === 'hp' ? 'hp' : 'eleven';
    persRadios(box, [['eleven', 'pr_eng_el'], ['hp', 'pr_eng_hp']], cur, function (v) { pref.engine = v; prefSave(); persEngine(); }, function (it) { return el('button', '', t(it[1])); });
    var note = $('pr-eng-note'); if (!note) return;
    if (!voiceSrv) note.textContent = '';
    else if (!voiceSrv.on) note.textContent = t('pr_eng_off');
    else note.textContent = t('pr_eng_use', { u: voiceSrv.used || 0, l: voiceSrv.limit || 0 });
  }
  function persRender() {
    if (!$('pr-call')) return;
    $('pr-call').value = pref.call || '';
    persRadios($('pr-accent'), ACCENTS, pref.accent || 'blue', function (v) { pref.accent = v; prefSave(); prefApply(); }, function (it) {
      var b = el('button', 'sw'); b.style.setProperty('--sw', it[1]); b.appendChild(el('i')); b.appendChild(document.createTextNode(t(it[2]))); return b;
    });
    persRadios($('pr-hero'), HEROES, pref.hero || 'orbit', function (v) { pref.hero = v; prefSave(); prefApply(); renderDayline(); }, function (it) { return el('button', '', t(it[1])); });
    $('pr-welcome').checked = pref.welcome !== false;
    $('pr-calm').checked = !!pref.calm;
    var r = pref.rate || 1; $('pr-rate').value = String(r);
    $('pr-rate').previousElementSibling.textContent = t('pr_rate') + ' · ' + r.toFixed(2) + '×';
    persVoices();
    persEngine();
  }
  function foldState() { try { return JSON.parse(window.localStorage.getItem(KEY_FOLDS) || '{}') || {}; } catch (e) { return {}; } }
  function persInit() {
    if (!$('pr-call')) return;
    var timer = null;
    $('pr-call').addEventListener('input', function () {
      pref.call = $('pr-call').value.replace(/\s+/g, ' ').slice(0, 24); prefSave();
      clearTimeout(timer); timer = setTimeout(function () { if (lastDash) renderHero(lastDash); else { var h = $('hero-hello'); if (h) h.textContent = greetText(); } }, 250);
    });
    $('pr-welcome').addEventListener('change', function () { pref.welcome = $('pr-welcome').checked; prefSave(); });
    $('pr-calm').addEventListener('change', function () { pref.calm = $('pr-calm').checked; prefSave(); prefApply(); });
    $('pr-voice').addEventListener('change', function () { pref.voice = $('pr-voice').value || ''; prefSave(); });
    $('pr-rate').addEventListener('input', function () {
      var r = Math.min(1.3, Math.max(0.7, +$('pr-rate').value || 1)); pref.rate = r; prefSave();
      $('pr-rate').previousElementSibling.textContent = t('pr_rate') + ' · ' + r.toFixed(2) + '×';
    });
    $('pr-test').addEventListener('click', function () {
      var n = $('pr-voice-note'); n.textContent = '';
      speakAny(greetText(), function (ok) {
        if (!ok) n.textContent = t('pr_test_fail');
        else if (pref.engine !== 'hp' && ttsWhy && voiceSrv && voiceSrv.on !== undefined) n.textContent = t('pr_why_' + ttsWhy) || '';
        persEngine();
      });
    });
    if (ttsOk()) {
      try { window.speechSynthesis.addEventListener('voiceschanged', persVoices); } catch (e) { /* abaikan */ }
      setTimeout(persVoices, 600); setTimeout(persVoices, 2000); // Chrome Android memuat daftar suara dengan jeda
    }
    var fs = foldState();
    document.querySelectorAll('#tab-atur details.fold[data-fold]').forEach(function (d) {
      var k = d.getAttribute('data-fold');
      if (fs[k] === true) d.open = true; else if (fs[k] === false) d.open = false;
      d.addEventListener('toggle', function () { var m = foldState(); m[k] = d.open; try { window.localStorage.setItem(KEY_FOLDS, JSON.stringify(m)); } catch (e) { /* abaikan */ } });
    });
    persRender();
  }

  function renderHero(data) {
    var first = callName();
    lastDash = data || lastDash;
    var now = wibNow();
    $('hero-date').textContent = DAYS[state.lang][now.getDay()] + ', ' + now.getDate() + ' ' + MONTHS[state.lang][now.getMonth()] + ' ' + now.getFullYear();
    $('hero-hello').textContent = greetWord() + (first ? ', ' + first : '') + '.';
    var sum = '';
    if (data) {
      var ty = data.today.replace(/-/g, '');
      var n = data.agenda.filter(function (a) { return a.ymd === ty; }).length;
      sum = n === 0 ? t('sum_zero') : n === 1 ? t('sum_one') : t('sum_n', { n: n });
    }
    $('hero-sum').textContent = sum;
    skyUpdate(data);
    renderDayline();
    welcomeFill(data);
  }

  // Planet/orbit di Beranda: jam WIB hidup + tiga chip berisi data asli
  var skyTimer = null;
  function skyClock() {
    var w = wibNow(), c = $('sky-clock');
    if (c) c.textContent = ('0' + w.getHours()).slice(-2) + ':' + ('0' + w.getMinutes()).slice(-2);
    renderDayline();
  }
  function skyUpdate(data) {
    skyClock();
    if (!skyTimer) skyTimer = setInterval(skyClock, 20000);
    if (!data || !data.agenda) return;
    var ty = data.today.replace(/-/g, '');
    var n = data.agenda.filter(function (x) { return x.ymd === ty && x.status === 'Aktif'; }).length;
    $('sky-b').textContent = n ? t('sky_ag', { n: n }) : t('sky_ag0');
    $('sky-c').textContent = tdData && tdData.items ? t('sky_td', { n: tdData.items.filter(function (x) { return !x.done; }).length }) : (data.surat && data.surat.length ? t('sky_su', { n: data.surat.length }) : '');
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-go]') : null;
    if (!b) return;
    var tb = document.querySelector('.nav .tab[data-tab="' + b.getAttribute('data-go') + '"]');
    if (tb) tb.click();
  });

  function renderNext(data) {
    var box = $('next-card'); box.hidden = true; box.innerHTML = '';
    if (!data || !data.agenda) return;
    var w = wibNow(), nowHm = ('0' + w.getHours()).slice(-2) + ':' + ('0' + w.getMinutes()).slice(-2), ty = data.today.replace(/-/g, '');
    var it = null;
    for (var i = 0; i < data.agenda.length; i++) {
      var x = data.agenda[i];
      if (x.status !== 'Aktif') continue;
      if (x.ymd > ty || (x.ymd === ty && (x.allDay || (x.end || x.start) >= nowHm))) { it = x; break; }
    }
    if (!it) { var sa = $('sky-a'); if (sa) sa.textContent = t('sky_none'); return; }
    var when = it.ymd === ty ? (it.allDay ? t('allday') : it.start) : dayLabel(it.ymd) + (it.allDay ? '' : ' · ' + it.start);
    var live = it.ymd === ty && !it.allDay && it.start <= nowHm && (it.end || it.start) >= nowHm;
    box.className = 'now' + (live ? ' live' : '');
    box.appendChild(el('small', '', live ? t('now_live', { x: it.end || it.start }) : t('next_up') + ' · ' + when));
    box.appendChild(el('b', '', it.title));
    var sub = [];
    if (it.kind === 'Meeting') sub.push(/Online\s*$/.test(it.title) ? 'Online' : 'Offline');
    if (it.meet) sub.push(it.meet.replace(/^https?:\/\//, ''));
    else if (it.location && !safeUrl(it.location)) sub.push(it.location);
    if (sub.length) box.appendChild(el('span', '', sub.join(' · ')));
    box.onclick = function () { openDetail(it); };
    box.hidden = false;
    var sa2 = $('sky-a'); if (sa2) sa2.textContent = t('sky_next') + ' · ' + when + ' · ' + it.title;
  }

  function renderDash(data) {
    renderHero(data);
    var ag = $('agenda'), su = $('surat');
    ag.innerHTML = ''; su.innerHTML = '';
    if (!data) return;

    renderNext(data);
    loadWarn();
    if (!agList(data).length) ag.appendChild(el('p', 'empty', t(agHi && data.agenda.length ? 'prio_none' : 'agenda_empty')));
    var todayYmd = data.today.replace(/-/g, ''), tomorrowYmd = addDaysYmd(data.today, 1);
    var cur = null, blk = null;
    agList(data).forEach(function (it) {
      if (it.ymd !== cur) { cur = it.ymd; blk = dayBlock(it.ymd, todayYmd, tomorrowYmd); ag.appendChild(blk.box); }
      var ev = el('div', 'ev' + prioCls(it.prio) + (it.status === 'Draf' ? ' draft' : '') + (isLiveNow(it, todayYmd) ? ' live' : ''));
      ev.appendChild(el('div', 'ev-time', it.allDay ? t('allday') : it.start + (it.end ? ' - ' + it.end : '')));
      var main = el('div', 'ev-main');
      main.appendChild(titleBtn(it));
      var sub = [];
      if (it.status === 'Draf') sub.push(t('draft'));
      if (it.location && !safeUrl(it.location)) sub.push(it.location);
      var gn = Array.isArray(it.guests) ? it.guests.length : it.guests;
      if (gn) sub.push(t('guests_n', { n: gn }));
      var s2 = el('div', 'ev-sub', sub.join(' · '));
      var mu = safeUrl(it.maps);
      if (mu) {
        if (sub.length) s2.appendChild(document.createTextNode(' · '));
        var a = el('a', '', t('maps')); a.href = mu; a.target = '_blank'; a.rel = 'noopener noreferrer';
        s2.appendChild(a);
      }
      if (s2.textContent) main.appendChild(s2);
      ev.appendChild(main);
      blk.body.appendChild(ev);
    });

    if (!data.surat.length) su.appendChild(el('p', 'empty', t('surat_empty')));
    data.surat.forEach(function (m) {
      var d = el('div', 'mail');
      var msb = el('div', 'mail-subj');
      var mob = el('button', 'mail-open', m.subject || '-'); mob.type = 'button';
      mob.addEventListener('click', function () { openMail(m); });
      msb.appendChild(mob); d.appendChild(msb);
      var meta = el('div', 'mail-meta');
      var ok = (m.result || '').toLowerCase() === 'terkirim';
      meta.appendChild(el('span', 'mail-res' + (ok ? '' : ' bad'), ok ? t('sent') : (m.result || '?')));
      var parts = [t('to_') + ' ' + m.to];
      if (m.attachments) parts.push(t('att_') + ': ' + m.attachments);
      parts.push(String(m.time || '').slice(0, 16));
      meta.appendChild(document.createTextNode(parts.join(' · ')));
      d.appendChild(meta);
      su.appendChild(d);
    });
  }

  function renderConn(p) {
    var dl = $('conn');
    dl.innerHTML = '';
    if (!p) return;
    var problems = [];
    if (!p.senderOk) problems.push(t('sender_bad'));
    if (p.sheetError) problems.push(t('sheet_bad') + p.sheetError);

    function row(label, value, cls) {
      var r = el('div', 'row');
      r.appendChild(el('dt', '', label));
      r.appendChild(el('dd', cls || '', value));
      dl.appendChild(r);
    }
    row(t('row_user'), p.user);
    row(t('row_sender'), p.sender, p.senderOk ? '' : 'err');
    row(t('row_time'), p.serverTime);
    row(t('row_sheet'), p.jadwalRows == null ? '-' : String(p.jadwalRows), p.sheetError ? 'err' : '');
    row(t('row_status'), problems.length ? t('status_warn') : t('status_ok'), problems.length ? 'err' : 'ok');
    $('sys').open = problems.length > 0;
    return problems;
  }

  // ---------- tab ----------
  var tab = 'home', jScope = 'upcoming', jData = null, homeStale = false, formState = null;

  function setMenu(open) {
    var nav = $('nav'), mb = $('btn-menu');
    document.body.classList.toggle('menu-open', !!open);
    $('nav-ov').hidden = !open;
    mb.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) { var on = nav.querySelector('.tab.on'); if (on) on.focus(); } 
    syncScroll();
    if (open) document.body.style.overflow = 'hidden';
  }
  function switchTab(name) {
    var prevTab = tab;
    tab = name;
    setMenu(false);
    var tl = document.querySelector('.tab[data-tab="' + name + '"] span'); if (tl) $('top-tab').textContent = tl.textContent;
    document.querySelectorAll('.tab').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-tab') === name); });
    $('tab-home').hidden = name !== 'home';
    $('tab-jadwal').hidden = name !== 'jadwal';
    $('tab-surat').hidden = name !== 'surat';
    $('tab-catatan').hidden = name !== 'catatan';
    $('tab-kelas').hidden = name !== 'kelas';
    $('tab-amb').hidden = name !== 'amb'; $('tab-mc').hidden = name !== 'mc';
    $('tab-kontak').hidden = name !== 'kontak';
    $('tab-meeting').hidden = name !== 'meeting';
    $('tab-todo').hidden = name !== 'todo';
    $('tab-stat').hidden = name !== 'stat'; $('tab-rekap').hidden = name !== 'rekap'; $('tab-cari').hidden = name !== 'cari'; $('tab-atur').hidden = name !== 'atur';
    if (name === 'stat') loadStat();
    if (name === 'rekap') loadRekap();
    if (name === 'atur') loadAtur();
    if (name === 'cari') setTimeout(function () { $('cari-in').focus(); }, 60);
    if (name === 'todo') loadTodo();
    if (name === 'meeting') loadMeeting();
    if (name === 'kontak') loadKontak();
    if (name === 'amb') loadAmb();
    if (name === 'mc') loadMc();
    if (name === 'kelas') loadKelas();
    if (name === 'jadwal') { if (prevTab !== 'jadwal') calMode = 'week'; setViewUi(); reloadJadwalView(); }
    if (name === 'surat') { if (sMode === 'compose') showCompose(); else showSuratList(); }
    if (name === 'catatan') loadCatatan();
    if (name === 'home' && homeStale) { homeStale = false; refresh(); }
  }

  // ---------- jadwal ----------
  function remLabel(m) {
    var u = function (k) { return t(k); };
    if (m === 0) return t('rem_now');
    if (m % 10080 === 0) return (m / 10080) + ' ' + u('u_week');
    if (m % 1440 === 0) return (m / 1440) + ' ' + u('u_day');
    if (m % 60 === 0) return (m / 60) + ' ' + u('u_hour');
    return m + ' ' + u('u_min');
  }

  function loadJadwal() {
    say('j-msg', t('loading'));
    var scope = jScope;
    api('jadwalList', { scope: scope })
      .then(function (d) { if (scope !== jScope) return; jData = d; say('j-msg', ''); renderJadwal(); })
      .catch(function (e) { if (e && e.code === 'unauthorized') logout(t('err_unauthorized')); else say('j-msg', errText(e), 'err'); });
  }

  function renderJadwal() {
    var box = $('j-list');
    box.innerHTML = '';
    if (!jData) return;
    if (!jData.items.length) { box.appendChild(el('p', 'empty', t('j_empty_' + jData.scope))); return; }
    var todayYmd = jData.today.replace(/-/g, ''), tomorrowYmd = addDaysYmd(jData.today, 1);
    var cur = null, day = null;
    jData.items.forEach(function (it) {
      var key = it.error ? 'bad' : it.ymd;
      if (key !== cur) {
        cur = key;
        if (it.error) {
          day = el('div', 'day');
          day.appendChild(el('div', 'day-l', ''));
          day.firstChild.appendChild(el('div', 'day-num', '!'));
          var bd = el('div', 'day-r');
          var hh = el('div', 'day-h'); hh.appendChild(el('b', '', t('j_fix').replace(/: $/, ''))); bd.appendChild(hh);
          day.appendChild(bd);
          day.body = bd;
          box.appendChild(day);
        } else {
          day = dayBlock(it.ymd, todayYmd, tomorrowYmd);
          box.appendChild(day.box);
        }
      }
      var ev = el('div', 'ev' + prioCls(it.prio) + (it.error ? ' bad' : it.status === 'Draf' ? ' draft' : ''));
      ev.appendChild(el('div', 'ev-time', it.error ? '-' : it.allDay ? t('allday') : it.start + (it.end ? ' - ' + it.end : '')));
      var main = el('div', 'ev-main');
      main.appendChild(titleBtn(it));
      if (it.error) main.appendChild(el('div', 'ev-warn', t('j_fix') + it.error));
      var sub = [];
      if (it.status === 'Draf') sub.push(t('draft'));
      if (it.depart) sub.push(t('f_otw', { x: it.depart }));
      if (it.location) sub.push(it.location);
      if (it.guests.length) sub.push(t('guests_n', { n: it.guests.length }));
      var s2 = el('div', 'ev-sub', sub.join(' · '));
      var mu = safeUrl(it.maps);
      if (mu) {
        if (sub.length) s2.appendChild(document.createTextNode(' · '));
        var a = el('a', '', t('maps')); a.href = mu; a.target = '_blank'; a.rel = 'noopener noreferrer';
        s2.appendChild(a);
      }
      if (s2.textContent) main.appendChild(s2);
      if (/^Galat/.test(it.sync)) main.appendChild(el('div', 'ev-warn', it.sync));
      var act = el('div', 'ev-act');
      var be = el('button', 'lnk', t('j_edit')); be.type = 'button';
      be.addEventListener('click', function () { openForm(it); });
      act.appendChild(be);
      var bc = el('button', 'lnk' + (it.status === 'Batal' ? '' : ' danger'), it.status === 'Batal' ? t('j_restore') : t('j_cancel')); bc.type = 'button';
      bc.addEventListener('click', function () { changeStatus(it, bc); });
      act.appendChild(bc);
      main.appendChild(act);
      ev.appendChild(main);
      (day.body || day).appendChild(ev);
    });
    if (jData.total > jData.items.length) box.appendChild(el('p', 'more', t('j_more', { n: jData.total })));
  }

  function changeStatus(it, btn) {
    var cancelling = it.status !== 'Batal';
    if (cancelling && !window.confirm(t('j_confirm_cancel', { t: it.title }))) return;
    btn.disabled = true;
    lockBox($('j-list'), true);
    say('j-msg', t('saving'));
    api('jadwalStatus', { id: it.id, status: cancelling ? 'Batal' : 'Aktif' })
      .then(function (r) {
        homeStale = true;
        say('j-msg', r.syncError ? t('j_sync_err') + r.syncError : t('j_saved'), r.syncError ? 'err' : 'ok');
        if (calMode !== 'list') { loadCal(true); return; }
        return api('jadwalList', { scope: jScope }).then(function (d) { jData = d; renderJadwal(); });
      })
      .catch(function (e) { btn.disabled = false; if (e && e.code === 'unauthorized') logout(t('err_unauthorized')); else say('j-msg', errText(e), 'err'); })
      .then(function () { lockBox($('j-list'), false); });
  }

  // ---------- kelas ----------
  var kLibur = null;
  var kData = null, kSess = {}, kOpen = {}, kForm = null, kSaving = false, mForm = null, mSaving = false;

  function modeLabel(m) { return t(m === 'Online' ? 'k_online' : 'k_offline'); }
  function stripMk(s) { return String(s || '').replace(/^\[Make-up\]\s*/i, ''); }
  function whenText(date, start, end) {
    return dayLabel(date.replace(/-/g, '')) + (start ? ' ' + t('k_at') + ' ' + start + (end ? '–' + end : '') : '');
  }

  function loadKelas() {
    if (!kData && !$('k-msg').textContent) say('k-msg', t('loading'));
    api('kelasList', {})
      .then(function (d) { kData = d; kSess = {}; if ($('k-msg').textContent === t('loading')) say('k-msg', ''); renderKelas(); })
      .catch(function (e) { if (e && e.code === 'unauthorized') logout(t('err_unauthorized')); else say('k-msg', errText(e), 'err'); });
  }

  function kChanged() { kData = null; kSess = {}; calCache = {}; calData = null; jData = null; homeStale = true; }

  function renderKelas() {
    var box = $('k-list');
    if (!box) return;
    box.innerHTML = '';
    if (!kData) return;
    if (!kData.courses.length) { box.appendChild(el('p', 'tiny', t('k_none'))); return; }
    kData.courses.forEach(function (c) {
      var card = el('div', 'kc');
      card.appendChild(el('h3', '', c.name));
      var meta = el('p', 'meta', [c.lecturer, c.room].filter(Boolean).join(' · ') + ' ');
      meta.appendChild(el('span', 'badge' + (c.mode === 'Online' ? ' on' : ''), modeLabel(c.mode)));
      card.appendChild(meta);
      if (c.slots) card.appendChild(el('p', 'meta', c.slots));
      card.appendChild(el('p', 'next', c.next ? t('k_next') + ': ' + whenText(c.next.date, c.next.start, c.next.end) + ' · ' + t('k_left', { n: c.upcoming }) : t('k_done')));
      var bar = el('div', 'bar');
      var open = !!kOpen[c.id];
      var b1 = el('button', 'btn ghost sm', t(open ? 'k_hide' : 'k_sessions')); b1.type = 'button';
      b1.addEventListener('click', function () { kOpen[c.id] = !kOpen[c.id]; renderKelas(); });
      var bu = el('button', 'btn ghost sm', t('k_edit')); bu.type = 'button';
      bu.addEventListener('click', function () { openUc(c); });
      var b2 = el('button', 'btn ghost sm', t('k_stop')); b2.type = 'button';
      b2.addEventListener('click', function () { stopKelas(c, b2); });
      bar.appendChild(b1); bar.appendChild(bu); bar.appendChild(b2);
      card.appendChild(bar);
      if (open) {
        var list = el('div', 'ks'); card.appendChild(list);
        if (kSess[c.id]) fillSessions(list, c, kSess[c.id]);
        else {
          list.appendChild(el('p', 'tiny', t('loading')));
          api('kelasSessions', { series: c.id }).then(function (d) { kSess[c.id] = d.items; if (kOpen[c.id]) { list.innerHTML = ''; fillSessions(list, c, d.items); } })
            .catch(function (e) { list.innerHTML = ''; list.appendChild(el('p', 'msg err', errText(e))); });
        }
      }
      box.appendChild(card);
    });
  }

  function fillSessions(list, c, items) {
    var from = isoAdd(kData.today, -21);
    var shown = items.filter(function (x) { return x.date >= from; });
    if (!shown.length) { list.appendChild(el('p', 'tiny', t('k_done'))); return; }
    shown.forEach(function (it) {
      var past = it.date < kData.today, cx = it.status === 'Batal';
      var row = el('div', 'ks-row'), w = el('div', 'w', whenText(it.date, it.start, it.end));
      var sm = el('small', '', cx ? '' : modeLabel(it.mode || c.mode) + (it.location && it.mode !== 'Online' ? ' · ' + it.location : ''));
      if (it.kind === 'Make-up') { sm.appendChild(document.createTextNode(' ')); sm.appendChild(el('span', 'badge mk', 'Make-up')); }
      if (cx) { sm.appendChild(el('span', 'badge cx', t('k_noclass'))); if (it.attNote) sm.appendChild(document.createTextNode(' ' + it.attNote)); }
      if (it.att) { sm.appendChild(document.createTextNode(' ')); sm.appendChild(el('span', 'badge cx', t('att_' + it.att.toLowerCase()))); if (it.attNote) sm.appendChild(document.createTextNode(' ' + it.attNote)); }
      w.appendChild(sm); row.appendChild(w);
      var bar = el('div', 'bar');
      var mkBtn = function (label, fn) { var b = el('button', 'btn ghost sm', label); b.type = 'button'; b.addEventListener('click', function () { fn(b); }); bar.appendChild(b); };
      if (cx) mkBtn(t('k_reopen'), function (b) { reopenSession(it, b); });
      else {
        if (!past) {
          mkBtn(t('k_makeup'), function () { openMakeup(it, c); });
          mkBtn(t((it.mode || c.mode) === 'Online' ? 'k_to_offline' : 'k_to_online'), function (b) { toggleMode(it, c, b); });
          mkBtn(t('k_noclass'), function (b) { noClass(it, b); });
        }
        mkBtn(t(it.att ? 'k_att_edit' : 'k_att_btn'), function () { openAtt(it, c); });
      }
      row.appendChild(bar);
      list.appendChild(row);
    });
  }

  function noClass(it, btn) {
    btn.disabled = true; say('k-msg', t('k_saving'));
    api('kelasCancelMany', { ids: [it.id] })
      .then(function (r) { kChanged(); say('k-msg', r.syncError ? t('k_sync_err') : t('k_noclass_ok'), r.syncError ? 'warn' : 'ok'); loadKelas(); })
      .catch(function (e) { btn.disabled = false; say('k-msg', errText(e), 'err'); });
  }
  function reopenSession(it, btn) {
    btn.disabled = true; say('k-msg', t('k_saving'));
    api('jadwalStatus', { id: it.id, status: 'Aktif' })
      .then(function (r) { kChanged(); say('k-msg', r.syncError ? t('k_sync_err') : t('k_reopened'), r.syncError ? 'warn' : 'ok'); loadKelas(); })
      .catch(function (e) { btn.disabled = false; say('k-msg', errText(e), 'err'); });
  }

  // ----- kehadiran -----
  var atForm = null;
  function openAtt(it, c) {
    atForm = { it: it, c: c };
    $('atf-info').textContent = stripMk(it.title) + ' — ' + whenText(it.date, it.start, it.end);
    $('atf-status').value = it.att || 'Absent'; $('atf-reason').value = it.attNote || '';
    $('atf-clear').hidden = !it.att; say('atf-msg', '');
    $('atsheet').hidden = false; document.body.style.overflow = 'hidden';
  }
  function closeAtt() { $('atsheet').hidden = true; atForm = null; syncScroll(); }
  function saveAtt(status) {
    if (!atForm || atForm.busy) return;
    atForm.busy = true; var form = $('atf'), c = atForm.c;
    lockUi(form, true, '.msg'); say('atf-msg', t('k_saving'));
    api('kelasAttend', { id: atForm.it.id, status: status, reason: status ? $('atf-reason').value.trim() : '' })
      .then(function () { lockUi(form, false, '.msg'); closeAtt(); if (c) delete kSess[c.id]; renderKelas(); say('k-msg', t('k_att_saved'), 'ok'); })
      .catch(function (e) { atForm.busy = false; lockUi(form, false, '.msg'); say('atf-msg', errText(e), 'err'); });
  }

  // ----- ubah mata kuliah -----
  var ucForm = null;
  function openUc(c) {
    ucForm = { c: c };
    $('ucf-name').value = c.name; $('ucf-lect').value = c.lecturer; $('ucf-room').value = c.room; $('ucf-mode').value = c.mode;
    say('ucf-msg', ''); $('ucsheet').hidden = false; document.body.style.overflow = 'hidden';
  }
  function closeUc() { $('ucsheet').hidden = true; ucForm = null; syncScroll(); }
  function submitUc(ev) {
    ev.preventDefault();
    if (!ucForm || ucForm.busy) return;
    var name = $('ucf-name').value.trim();
    if (!name) { say('ucf-msg', t('k_v_name'), 'err'); return; }
    ucForm.busy = true; var form = $('ucf'), c = ucForm.c;
    lockUi(form, true, '.msg'); say('ucf-msg', t('k_saving_long'));
    api('kelasUpdate', { series: c.id, name: name, lecturer: $('ucf-lect').value.trim(), room: $('ucf-room').value.trim(), mode: $('ucf-mode').value })
      .then(function (r) { lockUi(form, false, '.msg'); closeUc(); kChanged(); say('k-msg', r.syncError ? t('k_sync_err') : t('k_updated', { n: r.count }), r.syncError ? 'warn' : 'ok'); loadKelas(); })
      .catch(function (e) { ucForm.busy = false; lockUi(form, false, '.msg'); say('ucf-msg', errText(e), 'err'); });
  }

  // ----- kelola libur -----
  var lEditId = '';
  function openLibur() {
    $('lsheet').hidden = false; document.body.style.overflow = 'hidden';
    say('l-msg', ''); $('l-clash').innerHTML = ''; resetLf();
    api('liburList', {}).then(function (d) { kLibur = d.items; renderLiburList(); })
      .catch(function (e) { say('l-msg', errText(e), 'err'); });
  }
  function closeLibur() { $('lsheet').hidden = true; syncScroll(); }
  function renderLiburList() {
    var box = $('l-list'); box.innerHTML = '';
    (kLibur || []).forEach(function (h) {
      var row = el('div', 'lrow'), w = el('div', 'w', h.label);
      w.appendChild(el('small', '', fmtRange(h.from, h.to) + ' · ' + t(kindKey(h.kind)) + (h.kind === 'Semester' ? '' : ' · ' + t(h.skip ? 'k_l_skip_yes' : 'k_l_skip_no'))));
      row.appendChild(w);
      var bar = el('div', 'bar');
      var e = el('button', 'btn ghost sm', t('k_edit')); e.type = 'button'; e.addEventListener('click', function () { editLf(h); });
      var d = el('button', 'btn ghost sm', t('k_del')); d.type = 'button'; d.addEventListener('click', function () { delLibur(h, d); });
      bar.appendChild(e); bar.appendChild(d); row.appendChild(bar); box.appendChild(row);
    });
  }
  function kindKey(k) { return k === 'Ujian' ? 'kind_ujian' : k === 'Libur semester' ? 'kind_sem_break' : k === 'Semester' ? 'kind_semester' : 'kind_libur'; }
  function lfRanges() {
    return Array.prototype.map.call($('lf-ranges').querySelectorAll('.rrow'), function (r) { return { from: r.querySelector('[data-r=f]').value, to: r.querySelector('[data-r=t]').value }; });
  }
  function renderLfRanges(list) {
    var box = $('lf-ranges'); box.innerHTML = '';
    list.forEach(function (rg, i) {
      var row = el('div', 'rrow');
      var f1 = el('label', 'fl'); f1.appendChild(el('span', '', t('k_f_from'))); var i1 = el('input'); i1.type = 'date'; i1.value = rg.from; i1.setAttribute('data-r', 'f'); f1.appendChild(i1);
      var f2 = el('label', 'fl'); f2.appendChild(el('span', '', t('k_l_to'))); var i2 = el('input'); i2.type = 'date'; i2.value = rg.to; i2.setAttribute('data-r', 't'); f2.appendChild(i2);
      row.appendChild(f1); row.appendChild(f2);
      if (list.length > 1) {
        var x = el('button', 'btn ghost sm', '✕'); x.type = 'button'; x.setAttribute('aria-label', t('k_rm'));
        x.addEventListener('click', function () { var l = lfRanges(); l.splice(i, 1); renderLfRanges(l); });
        row.appendChild(x);
      }
      box.appendChild(row);
    });
  }
  function resetLf() {
    lEditId = ''; $('lf-title').textContent = t('k_l_add_t');
    $('lf-label').value = ''; renderLfRanges([{ from: '', to: '' }]);
    $('lf-kind').value = 'Libur'; $('lf-skip').checked = true;
  }
  function editLf(h) {
    lEditId = h.id; $('lf-title').textContent = t('k_l_edit_t');
    $('lf-label').value = h.label; renderLfRanges([{ from: h.from, to: h.to }]); $('lf-kind').value = h.kind; $('lf-skip').checked = h.skip;
    $('lf-label').focus();
  }
  function saveLibur(ev) {
    ev.preventDefault();
    var label = $('lf-label').value.trim(), ranges = lfRanges().filter(function (r) { return r.from; });
    if (!label || !ranges.length) { say('l-msg', t('k_l_v'), 'err'); return; }
    ranges = ranges.map(function (r) { return { from: r.from, to: r.to || r.from }; });
    var form = $('lf'); lockUi(form, true); say('l-msg', t('k_saving'));
    api('liburSave', { id: lEditId || undefined, label: label, ranges: ranges, kind: $('lf-kind').value, skip: $('lf-skip').checked })
      .then(function (d) { lockUi(form, false); kLibur = d.items; renderLiburList(); resetLf(); say('l-msg', t('k_l_saved'), 'ok'); })
      .catch(function (e) { lockUi(form, false); say('l-msg', errText(e), 'err'); });
  }
  function delLibur(h, btn) {
    if (!window.confirm(t('k_l_del_confirm', { x: h.label }))) return;
    btn.disabled = true;
    api('liburDelete', { id: h.id })
      .then(function (d) { kLibur = d.items; renderLiburList(); say('l-msg', t('k_l_deleted'), 'ok'); })
      .catch(function (e) { btn.disabled = false; say('l-msg', errText(e), 'err'); });
  }
  function checkClash() {
    var box = $('l-clash'); box.innerHTML = ''; say('l-msg', t('loading'));
    api('kelasHolidayClash', {}).then(function (d) {
      say('l-msg', '');
      if (!d.items.length) { box.appendChild(el('p', 'msg ok', t('k_clash_none'))); return; }
      d.items.forEach(function (x) {
        var row = el('div', 'lrow'), w = el('div', 'w', x.title + ' — ' + whenText(x.date, x.start, x.end));
        w.appendChild(el('small', '', x.holiday)); row.appendChild(w); box.appendChild(row);
      });
      var b = el('button', 'btn primary', t('k_clash_cancel', { n: d.items.length })); b.type = 'button';
      b.addEventListener('click', function () {
        b.disabled = true; say('l-msg', t('k_saving'));
        api('kelasCancelMany', { ids: d.items.map(function (x) { return x.id; }), reason: 'Libur' })
          .then(function (r) { kChanged(); box.innerHTML = ''; say('l-msg', r.syncError ? t('k_sync_err') : t('k_clash_done', { n: r.count }), r.syncError ? 'warn' : 'ok'); loadKelas(); })
          .catch(function (e) { b.disabled = false; say('l-msg', errText(e), 'err'); });
      });
      box.appendChild(b);
    }).catch(function (e) { say('l-msg', errText(e), 'err'); });
  }

  function toggleMode(it, c, btn) {
    var to = (it.mode || c.mode) === 'Online' ? 'Offline' : 'Online';
    btn.disabled = true; say('k-msg', t('k_saving'));
    api('kelasMakeup', { id: it.id, mode: to, room: c.room, key: newKey() })
      .then(function (r) { kChanged(); say('k-msg', r.syncError ? t('k_sync_err') : t('k_changed'), r.syncError ? 'warn' : 'ok'); loadKelas(); })
      .catch(function (e) { btn.disabled = false; say('k-msg', errText(e), 'err'); });
  }

  function stopKelas(c, btn) {
    if (!window.confirm(t('k_stop_confirm', { x: c.name }))) return;
    btn.disabled = true; say('k-msg', t('k_saving'));
    api('kelasStop', { series: c.id })
      .then(function (r) { kChanged(); say('k-msg', r.syncError ? t('k_sync_err') : t('k_stopped'), r.syncError ? 'warn' : 'ok'); loadKelas(); })
      .catch(function (e) { btn.disabled = false; say('k-msg', errText(e), 'err'); });
  }

  // ----- form mata kuliah -----
  function kWdOrder() { return [1, 2, 3, 4, 5, 6, 0]; }
  function renderSlots() {
    var box = $('kf-slots'); box.innerHTML = '';
    kForm.slots.forEach(function (s, i) {
      var row = el('div', 'kslot');
      var sel = el('select'); sel.setAttribute('data-k', 'wd');
      kWdOrder().forEach(function (w) { var o = el('option', '', DAYS[state.lang][w]); o.value = w; if (w === s.wd) o.selected = true; sel.appendChild(o); });
      var f1 = el('label', 'fl'); f1.appendChild(el('span', '', t('f_start'))); var i1 = el('input'); i1.type = 'time'; i1.value = s.start; i1.setAttribute('data-k', 'st'); f1.appendChild(i1);
      var f2 = el('label', 'fl'); f2.appendChild(el('span', '', t('f_end'))); var i2 = el('input'); i2.type = 'time'; i2.value = s.end; i2.setAttribute('data-k', 'en'); f2.appendChild(i2);
      var wrap = el('label', 'fl'); wrap.appendChild(el('span', '', t('k_f_day'))); wrap.appendChild(sel);
      row.appendChild(wrap); row.appendChild(f1); row.appendChild(f2);
      if (kForm.slots.length > 1) {
        var x = el('button', 'btn ghost sm x', '✕'); x.type = 'button'; x.setAttribute('aria-label', t('k_rm'));
        x.addEventListener('click', function () { readSlots(); kForm.slots.splice(i, 1); renderSlots(); kRecalc(); });
        row.appendChild(x);
      }
      box.appendChild(row);
    });
  }
  function readSlots() {
    var rows = $('kf-slots').querySelectorAll('.kslot');
    kForm.slots = Array.prototype.map.call(rows, function (r) {
      return { wd: +r.querySelector('[data-k=wd]').value, start: r.querySelector('[data-k=st]').value, end: r.querySelector('[data-k=en]').value };
    });
  }
  function fmtShortIso(iso) { var p = parseIso(iso); return p.d + ' ' + MONTHS[state.lang][p.m - 1].slice(0, 3); }
  function fmtRange(a, b) { return a === b ? fmtShortIso(a) : fmtShortIso(a) + ' – ' + fmtShortIso(b); }
  function ensureLibur(cb) {
    if (kLibur) { cb(); return; }
    api('liburList', {}).then(function (d) { kLibur = d.items; cb(); })
      .catch(function (e) { if (e && e.code === 'unauthorized') logout(t('err_unauthorized')); else say('k-msg', errText(e), 'err'); });
  }
  function holiIn(from, to) { return (kLibur || []).filter(function (h) { return h.kind !== 'Semester' && h.from <= to && h.to >= from; }); }
  function skipState(h) { var v = kForm.skipSt[h.id]; return v == null ? h.skip : v; }
  function renderSkip() {
    var box = $('kf-skip'); box.innerHTML = '';
    var from = $('kf-from').value, to = $('kf-to').value;
    if (!from || !to) return;
    holiIn(from, to).forEach(function (h) {
      var l = el('label', 'chip-c'), cb = el('input'); cb.type = 'checkbox'; cb.checked = skipState(h);
      cb.addEventListener('change', function () { kForm.skipSt[h.id] = cb.checked; kRecalc(true); });
      l.appendChild(cb); l.appendChild(document.createTextNode(' ' + h.label + ' (' + fmtRange(h.from, h.to) + ')'));
      box.appendChild(l);
    });
  }
  // Libur dilewati kalau ada baris yang dicentang, kecuali ada baris "tetap masuk" di tanggal yang sama
  function kSkipped(date) {
    var hs = (kLibur || []).filter(function (h) { return h.kind !== 'Semester' && date >= h.from && date <= h.to; });
    return hs.some(skipState) && !hs.some(function (h) { return !skipState(h); });
  }
  function kDates() {
    var from = $('kf-from').value, to = $('kf-to').value, out = [];
    if (!from || !to || from > to || !kForm.slots.length) return out;
    var d = from, guard = 0;
    while (d <= to && guard++ < 400) {
      var wd = wdOf(d);
      kForm.slots.forEach(function (s) { if (s.wd === wd && s.start && !kSkipped(d) && !kForm.removed[d + ' ' + s.start]) out.push({ date: d, start: s.start, end: s.end }); });
      d = isoAdd(d, 1);
    }
    return out;
  }
  function kRecalc(keepSkip) {
    readSlots();
    if (!keepSkip) renderSkip();
    var list = kDates();
    $('kf-count').textContent = list.length ? t('k_count', { n: list.length }) : t('k_count0');
    var box = $('kf-prev'); box.innerHTML = '';
    list.forEach(function (s) {
      var p = parseIso(s.date), chip = el('span', 'kp', DAYS[state.lang][wdOf(s.date)].slice(0, 3) + ' ' + p.d + '/' + p.m + ' ' + s.start);
      var x = el('button', '', '✕'); x.type = 'button'; x.setAttribute('aria-label', t('k_rm'));
      x.addEventListener('click', function () { kForm.removed[s.date + ' ' + s.start] = true; kRecalc(true); });
      chip.appendChild(x); box.appendChild(chip);
    });
    kForm.list = list;
  }
  function openKForm(pre) {
    if (pre && pre.type) pre = null; // dipanggil sebagai event handler
    ensureLibur(function () {
      var today = todayIso(), from = isoAdd(today, 1);
      var sem = (kLibur || []).filter(function (h) { return h.kind === 'Semester' && h.to >= from; })[0];
      kForm = { slots: [{ wd: 1, start: '', end: '' }], skipSt: {}, removed: {}, list: [], key: newKey() };
      ['kf-name', 'kf-lect', 'kf-room', 'kf-notes'].forEach(function (id) { $(id).value = ''; });
      $('kf-mode').value = 'Offline'; $('kf-remind').value = '30';
      if (pre) {
        $('kf-name').value = pre.name || ''; $('kf-lect').value = pre.lecturer || ''; $('kf-room').value = pre.room || ''; $('kf-notes').value = pre.notes || '';
        $('kf-mode').value = pre.mode === 'Online' ? 'Online' : 'Offline';
        var ps = parseSlotsText(pre.slots); if (ps.length) kForm.slots = ps;
      }
      $('kf-from').value = from; $('kf-to').value = sem ? sem.to : isoAdd(today, 90);
      say('kf-msg', '');
      renderSlots(); kRecalc();
      $('ksheet').hidden = false; document.body.style.overflow = 'hidden';
      setTimeout(function () { $('kf-name').focus(); }, 50);
    });
  }
  function closeKForm() { $('ksheet').hidden = true; kForm = null; syncScroll(); }

  function submitK(ev) {
    ev.preventDefault();
    if (kSaving || !kForm) return;
    readSlots();
    var name = $('kf-name').value.trim();
    if (!name) { say('kf-msg', t('k_v_name'), 'err'); return; }
    if (kForm.slots.some(function (s) { return !s.start; })) { say('kf-msg', t('k_v_slots'), 'err'); return; }
    if (kForm.slots.some(function (s) { return s.end && s.end <= s.start; })) { say('kf-msg', t('k_v_end'), 'err'); return; }
    var list = kDates();
    if (!list.length) { say('kf-msg', t('k_v_none'), 'err'); return; }
    var slotsTxt = kForm.slots.map(function (s) { return DAYS[state.lang][s.wd] + ' ' + s.start + (s.end ? '–' + s.end : ''); }).join('; ');
    var rem = +$('kf-remind').value;
    var form = $('kf');
    kSaving = true; lockUi(form, true, '.msg'); say('kf-msg', t('k_saving_long'), '');
    api('kelasCreate', {
      key: kForm.key,
      course: { name: name, lecturer: $('kf-lect').value.trim(), room: $('kf-room').value.trim(), mode: $('kf-mode').value, notes: $('kf-notes').value.trim(), remind: rem, slots: slotsTxt, period: $('kf-from').value + ' → ' + $('kf-to').value },
      sessions: list
    }).then(function (r) {
      kSaving = false; lockUi(form, false, '.msg'); closeKForm(); kChanged();
      say('k-msg', r.syncError ? t('k_sync_err') : t('k_saved', { n: r.count }), r.syncError ? 'warn' : 'ok');
      loadKelas();
    }).catch(function (e) { kSaving = false; lockUi(form, false, '.msg'); say('kf-msg', errText(e), 'err'); });
  }

  // ----- semester: tutup, arsip, pakai lagi -----
  var semData = null, semBusy = false;
  function openSem(tabName) {
    $('semsheet').hidden = false; document.body.style.overflow = 'hidden'; semTab(tabName || 'close');
  }
  function closeSem() { $('semsheet').hidden = true; syncScroll(); }
  function semTab(n) {
    $('sem-t-close').classList.toggle('on', n === 'close'); $('sem-t-arc').classList.toggle('on', n === 'arc');
    $('sem-close').hidden = n !== 'close'; $('sem-arc').hidden = n !== 'arc'; $('sem-next').hidden = n !== 'next';
    if (n === 'close') loadSemPreview(); else if (n === 'arc') loadSemArchive();
  }
  function semStatText(s) { var x = t('sem_pick', { p: s.past, u: s.upcoming || 0, h: s.hadir, i: s.izin, s: s.sakit, a: s.absen }); return s.upcoming == null ? x.replace(/ · \d+ [^·]*(?= · (Hadir|Present))/, '') : x; }
  function loadSemPreview() {
    var box = $('sem-courses'); box.innerHTML = '…'; say('sem-msg', '');
    api('semesterPreview', {}).then(function (d) {
      semData = d; box.innerHTML = '';
      if (!$('sem-label').value) $('sem-label').value = d.label;
      if (!d.courses.length) { box.appendChild(el('p', 'empty', t('sem_none'))); $('sem-do').disabled = true; return; }
      $('sem-do').disabled = false;
      d.courses.forEach(function (c) {
        var l = el('label', 'chip-c sem-c'), cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = true; cb.value = c.id;
        var w = el('span', 'w'); w.appendChild(el('b', '', c.name)); w.appendChild(el('span', 'tiny', (c.lecturer ? c.lecturer + ' · ' : '') + semStatText(c.stat)));
        l.appendChild(cb); l.appendChild(w); box.appendChild(l);
      });
    }).catch(function (e) { box.innerHTML = ''; say('sem-msg', errText(e), 'err'); });
  }
  function doSemClose() {
    if (semBusy) return;
    var ids = [].map.call($('sem-courses').querySelectorAll('input:checked'), function (c) { return c.value; });
    var label = $('sem-label').value.trim();
    if (!label) { say('sem-msg', t('sem_v_name'), 'err'); return; }
    if (!ids.length) { say('sem-msg', t('sem_v_pick'), 'err'); return; }
    if (!window.confirm(t('sem_confirm', { n: ids.length, x: label }))) return;
    semBusy = true; $('sem-do').disabled = true; say('sem-msg', t('saving'));
    var closing = semData.courses.filter(function (c) { return ids.indexOf(c.id) >= 0; });
    api('semesterClose', { label: label, ids: ids, key: newKey() }).then(function (r) {
      semBusy = false; kChanged(); loadKelas();
      say('k-msg', t('sem_done', { n: r.closed, c: r.cancelled }), r.syncError ? 'warn' : 'ok');
      showSemNext(closing, label);
    }).catch(function (e) { semBusy = false; $('sem-do').disabled = false; if (e && e.code === 'unauthorized') logout(t('err_unauthorized')); else say('sem-msg', errText(e), 'err'); });
  }
  // langkah 2: pilih mata kuliah yang berlanjut ke semester baru
  function showSemNext(courses, label) {
    $('sem-close').hidden = true; $('sem-arc').hidden = true; $('sem-next').hidden = false;
    $('sem-next-info').textContent = t('sem_next');
    renderReuse($('sem-reuse'), courses);
  }
  function renderReuse(box, courses) {
    box.innerHTML = '';
    courses.forEach(function (c) {
      var r = el('div', 'hist-r'), w = el('div', 'w');
      w.appendChild(el('b', '', c.name)); w.appendChild(el('div', 'tiny', [c.lecturer, c.room, c.slots].filter(Boolean).join(' · ')));
      var b = el('button', 'btn ghost sm', t('sem_reuse')); b.type = 'button';
      b.addEventListener('click', function () { closeSem(); openKForm(c); });
      r.appendChild(w); r.appendChild(b); box.appendChild(r);
    });
  }
  function loadSemArchive() {
    var box = $('sem-arc-list'); box.innerHTML = '…';
    api('semesterArchive', {}).then(function (d) {
      box.innerHTML = '';
      if (!d.semesters.length) { box.appendChild(el('p', 'empty', t('sem_arc_none'))); return; }
      d.semesters.forEach(function (s) {
        var h = el('h3', 'sub-h', s.label + ' · ' + s.closedAt.slice(0, 10)); box.appendChild(h);
        var inner = el('div', 'hist'); inner.hidden = false; box.appendChild(inner);
        s.courses.forEach(function (c) {
          var r = el('div', 'hist-r'), w = el('div', 'w');
          w.appendChild(el('b', '', c.name)); w.appendChild(el('div', 'tiny', (c.lecturer ? c.lecturer + ' · ' : '') + semStatText(c.stat)));
          var b = el('button', 'btn ghost sm', t('sem_reuse')); b.type = 'button';
          b.addEventListener('click', function () { closeSem(); openKForm(c); });
          r.appendChild(w); r.appendChild(b); inner.appendChild(r);
        });
      });
    }).catch(function (e) { box.innerHTML = ''; say('sem-msg', errText(e), 'err'); });
  }
  // "Hari jam" dari teks tersimpan, mis. "Senin 08:00–10:00; Rabu 13:00" -> slot
  function parseSlotsText(txt) {
    var out = [];
    String(txt || '').split(/;\s*/).forEach(function (part) {
      var m = part.match(/^(\S+)\s+(\d{1,2}:\d{2})(?:\s*[–-]\s*(\d{1,2}:\d{2}))?/);
      if (!m) return;
      var wd = -1; ['id', 'en'].forEach(function (L) { var i = DAYS[L].indexOf(m[1]); if (i >= 0) wd = i; });
      if (wd < 0) return;
      var pad = function (x) { return ('0' + x).slice(-5); };
      out.push({ wd: wd, start: pad(m[2]), end: m[3] ? pad(m[3]) : '' });
    });
    return out;
  }

  // ----- make-up -----
  function openMakeup(it, c) {
    mForm = { it: it, c: c, key: newKey(), done: false };
    $('mf-info').textContent = stripMk(it.title) + ' — ' + whenText(it.date, it.start, it.end);
    $('mf-date').value = it.date; $('mf-start').value = it.start || ''; $('mf-end').value = it.end || '';
    $('mf-mode').value = it.mode || (c && c.mode) || 'Offline';
    $('mf-room').value = it.mode === 'Offline' ? it.location : ((c && c.room) || '');
    $('mf-moved').checked = true; $('mf-fields').hidden = false; $('mf-msgbox').hidden = true; $('mf-save').hidden = false;
    say('mf-msg', '');
    toggleMfDate();
    $('msheet').hidden = false; document.body.style.overflow = 'hidden';
  }
  function toggleMfDate() {
    var on = $('mf-moved').checked;
    Array.prototype.forEach.call($('mf-date').closest('.grid2').parentNode.querySelectorAll('#mf-date, #mf-start, #mf-end'), function (i) { i.disabled = !on; });
  }
  function closeMakeup() {
    var done = mForm && mForm.done;
    $('msheet').hidden = true; mForm = null; syncScroll();
    if (done) loadKelas();
  }
  function moveText(it, to, moved, name) {
    var where = to.mode === 'Online' ? t('k_where_on') : (to.room ? t('k_where_room', { r: to.room }) : t('k_where_off'));
    var old = whenText(it.date, it.start, it.end), nw = whenText(to.date, to.start, to.end);
    return moved ? t('k_msg_move', { n: name, a: old, b: nw, w: where }) : t('k_msg_mode', { n: name, a: nw, w: where });
  }
  function submitMakeup(ev) {
    ev.preventDefault();
    if (mSaving || !mForm || mForm.done) return;
    var moved = $('mf-moved').checked, it = mForm.it;
    var to = { date: moved ? $('mf-date').value : it.date, start: moved ? $('mf-start').value : it.start, end: moved ? $('mf-end').value : it.end, mode: $('mf-mode').value, room: $('mf-room').value.trim() };
    if (moved && (!to.date || !to.start)) { say('mf-msg', t('k_v_when'), 'err'); return; }
    if (moved && to.end && to.end <= to.start) { say('mf-msg', t('k_v_end'), 'err'); return; }
    var payload = { id: it.id, mode: to.mode, room: to.room, key: mForm.key };
    if (moved) { payload.date = to.date; payload.start = to.start; payload.end = to.end; }
    var form = $('mf');
    mSaving = true; lockUi(form, true, '.msg'); say('mf-msg', t('k_saving'), '');
    api('kelasMakeup', payload).then(function (r) {
      mSaving = false; lockUi(form, false, '.msg'); mForm.done = true; kChanged();
      $('mf-fields').hidden = true; $('mf-save').hidden = true; $('mf-msgbox').hidden = false;
      $('mf-text').value = moveText(it, to, moved, stripMk(it.title));
      say('mf-msg', r.syncError ? t('k_sync_err') : t('k_made'), r.syncError ? 'warn' : 'ok');
    }).catch(function (e) { mSaving = false; lockUi(form, false, '.msg'); say('mf-msg', errText(e), 'err'); });
  }
  function copyMf() {
    var ta = $('mf-text'), done = function () { say('mf-msg', t('k_copied'), 'ok'); };
    try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(ta.value).then(done, function () { ta.select(); document.execCommand('copy'); done(); }); return; } } catch (e) { /* lanjut */ }
    ta.select(); try { document.execCommand('copy'); done(); } catch (e2) { /* abaikan */ }
  }

  // ---------- ambassador ----------
  var JABO_RE = /jakarta|jabodetabek|bogor|depok|tangerang|tangsel|bekasi|cikarang|serpong|bsd|cibubur|cikini|jaksel|jakpus|jakbar|jaktim|jakut/i;
  var aScope = 'upcoming', aData = null, bForm = null, bSaving = false, bTypeManual = false;

  function guessType(city, school) { return JABO_RE.test(city ? city : school) ? 'Dalam kota' : 'Luar kota'; }
  function longId(iso) { var p = parseIso(iso); return p.d + ' ' + MONTHS.id[p.m - 1] + ' ' + p.y; }
  function rangeId(a, b) {
    if (a === b) return longId(a);
    var p = parseIso(a), q = parseIso(b);
    if (p.m === q.m && p.y === q.y) return p.d + '–' + q.d + ' ' + MONTHS.id[p.m - 1] + ' ' + p.y;
    return longId(a) + ' – ' + longId(b);
  }
  function waLink(phone, text) { return 'https://wa.me/' + phone + '?text=' + encodeURIComponent(text); }
  function waIntro(a) { return 'Halo, perkenalkan aku Noel yang akan bareng sama kamu tanggal ' + rangeId(a.from, a.to) + ' ke sekolah ' + a.school + '. Terimakasih'; }
  function waCancel(a) { return 'Halo, mohon maaf, penugasan ke sekolah ' + a.school + ' tanggal ' + rangeId(a.from, a.to) + ' dibatalkan' + (a.cancelReason ? ' (' + a.cancelReason + ')' : '') + '. Terimakasih'; }
  function puisText(a) {
    var days = [], d = a.from, g = 0;
    while (d <= a.to && g++ < 40) { days.push(d); d = isoAdd(d, 1); }
    return days.map(function (day) {
      return ['Assign By: ' + (a.assignBy || '-'), 'Purpose: ' + a.purpose, 'Destination: ' + a.school + (a.city ? ', ' + a.city : ''), 'School Name: ' + a.school,
        'Destination Type: ' + (a.type === 'Luar kota' ? 'Luar Kota' : 'Dalam Kota'), 'Date Campaign: ' + day, 'Start Time: ' + a.start, 'End Time: ' + (a.end || '-')].join('\n');
    }).join('\n\n');
  }
  function copyText(str, doneMsg, id) {
    var done = function () { say(id, doneMsg, 'ok'); };
    var fallback = function () {
      var ta = document.createElement('textarea'); ta.value = str; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { /* abaikan */ } document.body.removeChild(ta);
    };
    try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(str).then(done, fallback); return; } } catch (e) { /* lanjut */ }
    fallback();
  }

  function loadAmb() {
    var scope = aScope;
    if (!aData && !$('a-msg').textContent) say('a-msg', t('loading'));
    api('ambList', { scope: scope })
      .then(function (d) { if (scope !== aScope) return; loadClash(); aData = d; if ($('a-msg').textContent === t('loading')) say('a-msg', ''); renderAmb(); })
      .catch(function (e) { if (e && e.code === 'unauthorized') logout(t('err_unauthorized')); else say('a-msg', errText(e), 'err'); });
  }
  // ----- bentrok kuliah vs Ambassador -----
  var pendingDraft = null;
  function loadClash() {
    api('izinScan', {}).then(function (d) {
      var box = $('a-clash-list'); box.innerHTML = '';
      $('a-clash').hidden = !d.items.length;
      d.items.forEach(function (x) {
        var r = el('div', 'hist-r'), w = el('div', 'w');
        var when = whenText(x.cls.date, x.cls.start, x.cls.end);
        w.appendChild(el('b', '', t('iz_clash', { c: x.cls.title, w: when, a: x.amb.title.replace(/^Student Ambassador:\s*/, '') })));
        if (x.cls.lecturer) w.appendChild(el('div', 'tiny', x.cls.lecturer));
        var bm = el('button', 'btn ghost sm', t('iz_mail')); bm.type = 'button';
        bm.addEventListener('click', function () { izinMail(x); });
        var bi = el('button', 'btn primary sm', t('iz_mark')); bi.type = 'button';
        bi.addEventListener('click', function () {
          bi.disabled = true;
          api('izinApply', { ids: [x.cls.id], reason: x.amb.title.replace(/^Student Ambassador:\s*/, 'Student Ambassador: ') })
            .then(function () { kChanged(); calCache = {}; say('a-msg', t('iz_marked'), 'ok'); loadClash(); })
            .catch(function (e) { bi.disabled = false; say('a-msg', errText(e), 'err'); });
        });
        var bar = el('div', 'bar tight'); bar.appendChild(bm); bar.appendChild(bi);
        r.appendChild(w); r.appendChild(bar); box.appendChild(r);
      });
    }).catch(function () { $('a-clash').hidden = true; });
  }
  function izinMail(x) {
    var go = function () {
      var lect = x.cls.lecturer, to = '', nm = '';
      (cData || []).forEach(function (c) {
        var f = String(c.full || c.name || '').toLowerCase().replace(/[^a-z ]/g, ' ');
        var l = String(lect || '').toLowerCase().replace(/[^a-z ]/g, ' ');
        var key = l.split(/\s+/).filter(function (w) { return w.length > 3; })[0];
        if (!to && key && f.indexOf(key) >= 0 && c.email) { to = c.email; nm = c.full || c.name || lect; }
      });
      var p = parseIso(x.cls.date), L = state.lang;
      var d = DAYS[L][wdOf(x.cls.date)] + ', ' + p.d + ' ' + MONTHS[L][p.m - 1] + ' ' + p.y;
      var tm = x.cls.start + (x.cls.end ? '-' + x.cls.end : '');
      var vars = { c: x.cls.title, d: d, t: tm, a: x.amb.title.replace(/^Student Ambassador:\s*/, ''), l: lect || t('iz_lect') };
      pendingDraft = { to: to, nama: nm || lect || '', lang: L === 'en' ? 'EN' : 'ID', subject: t('iz_subj', vars), body: t(x.amb.kind === 'MC' || x.amb.kind === 'Latihan' || x.amb.kind === 'Grand Rehearsal' ? 'iz_body_mc' : 'iz_body', vars) };
      switchTab('surat'); showCompose();
    };
    if (cData) go(); else api('kontakList', {}).then(function (d) { cData = d.items; go(); }).catch(go);
  }
  function ambChanged() { calCache = {}; calData = null; jData = null; homeStale = true; }

  function renderAmb() {
    var box = $('a-list');
    if (!box) return;
    box.innerHTML = '';
    if (!aData) return;
    if (!aData.items.length) { box.appendChild(el('p', 'tiny', t('a_none'))); return; }
    aData.items.forEach(function (a) {
      var cx = a.status === 'Batal', card = el('div', 'ac' + (cx ? ' cx' : ''));
      var h = el('h3', '', a.school); card.appendChild(h);
      var meta = el('p', 'meta', rangeId(a.from, a.to) + ' · ' + a.start + (a.end ? '–' + a.end : '') + ' ');
      meta.appendChild(el('span', 'badge', a.type === 'Luar kota' ? t('a_out_s') : t('a_in_s')));
      if (cx) { meta.appendChild(document.createTextNode(' ')); meta.appendChild(el('span', 'badge cx', t('a_badge_cx'))); }
      card.appendChild(meta);
      if (a.city) card.appendChild(el('p', 'line', a.city));
      card.appendChild(el('p', 'line', a.purpose + (a.assignBy ? ' · ' + t('a_by') + ': ' + a.assignBy : '')));
      if (a.maps) { var m = el('a', 'lnk', t('a_maps')); m.href = a.maps; m.target = '_blank'; m.rel = 'noopener'; var p0 = el('p', 'line'); p0.appendChild(m); card.appendChild(p0); }
      if (a.partners.length) {
        var pl = el('div', 'plist');
        a.partners.forEach(function (p) {
          var r = el('div', 'pr'); r.appendChild(el('span', '', p.name + (p.phone ? ' · +' + p.phone : '')));
          if (p.phone) { var w = el('a', 'wa', 'WhatsApp'); w.href = waLink(p.phone, cx ? waCancel(a) : waIntro(a)); w.target = '_blank'; w.rel = 'noopener'; r.appendChild(w); }
          pl.appendChild(r);
        });
        card.appendChild(pl);
      }
      if (a.type === 'Luar kota' && (a.lodging.name || a.lodging.address || a.lodging.maps)) {
        var lp = el('p', 'line', t('a_lodging') + ': ' + [a.lodging.name, a.lodging.address].filter(Boolean).join(', ') + ' ');
        if (a.lodging.maps) { var lm = el('a', 'lnk', t('a_maps')); lm.href = a.lodging.maps; lm.target = '_blank'; lm.rel = 'noopener'; lp.appendChild(lm); }
        card.appendChild(lp);
      }
      if (a.notes) card.appendChild(el('p', 'line', a.notes));
      if (cx && a.cancelReason) card.appendChild(el('p', 'line', t('a_reason') + ': ' + a.cancelReason));
      var bar = el('div', 'bar');
      var mk = function (label, fn) { var b = el('button', 'btn ghost sm', label); b.type = 'button'; b.addEventListener('click', function () { fn(b); }); bar.appendChild(b); };
      if (!cx) {
        if (a.to >= aData.today) mk(t('k_edit'), function () { openB(a); });
        mk(t('a_puis'), function () { copyText(puisText(a), t('a_copied'), 'a-msg'); });
        if (a.to >= aData.today) mk(t('a_cancel'), function (b) { cancelAmb(a, b); });
      }
      card.appendChild(bar);
      box.appendChild(card);
    });
  }

  function cancelAmb(a, btn) {
    var reason = window.prompt(t('a_cancel_ask', { x: a.school }), '');
    if (reason === null) return;
    btn.disabled = true; say('a-msg', t('k_saving'));
    api('ambCancel', { id: a.id, reason: reason.trim() })
      .then(function (r) { ambChanged(); say('a-msg', r.syncError ? t('k_sync_err') : t('a_cancelled'), r.syncError ? 'warn' : 'ok'); loadAmb(); })
      .catch(function (e) { btn.disabled = false; say('a-msg', errText(e), 'err'); });
  }

  // ----- form -----
  function renderPartners() {
    var box = $('bf-partners'); box.innerHTML = '';
    bForm.partners.forEach(function (p, i) {
      var row = el('div', 'prow');
      var f1 = el('label', 'fl'); f1.appendChild(el('span', '', t('a_pname'))); var i1 = el('input'); i1.type = 'text'; i1.maxLength = 80; i1.value = p.name; i1.setAttribute('data-p', 'n'); f1.appendChild(i1);
      var f2 = el('label', 'fl'); f2.appendChild(el('span', '', t('a_pphone'))); var i2 = el('input'); i2.type = 'tel'; i2.maxLength = 25; i2.value = p.phone; i2.setAttribute('data-p', 'p'); i2.placeholder = '0812...'; f2.appendChild(i2);
      row.appendChild(f1); row.appendChild(f2);
      var x = el('button', 'btn ghost sm', '✕'); x.type = 'button'; x.setAttribute('aria-label', t('k_rm'));
      x.addEventListener('click', function () { readPartners(); bForm.partners.splice(i, 1); if (!bForm.partners.length) bForm.partners.push({ name: '', phone: '' }); renderPartners(); });
      row.appendChild(x); box.appendChild(row);
    });
  }
  function readPartners() {
    bForm.partners = Array.prototype.map.call($('bf-partners').querySelectorAll('.prow'), function (r) {
      return { name: r.querySelector('[data-p=n]').value.trim(), phone: r.querySelector('[data-p=p]').value.trim() };
    });
  }
  var PURPOSES = ['Edufair', 'Presentasi', 'Edufair & Presentasi', 'Open House', 'Terima tamu', 'Photoshoot'];
  function isVisitPurpose() { var p = getPurpose(); return p === 'Terima tamu' || p === 'Photoshoot'; }
  function setPurpose(v) {
    var known = PURPOSES.indexOf(v) >= 0;
    $('bf-purpose-sel').value = known ? v : '__other';
    $('bf-purpose').hidden = known; $('bf-purpose').value = known ? '' : v;
  }
  function getPurpose() { var v = $('bf-purpose-sel').value; return v === '__other' ? ($('bf-purpose').value.trim() || 'Edufair') : v; }
  function bRefresh() {
    var city = $('bf-city').value.trim(), school = $('bf-school').value.trim();
    if (!bTypeManual && isVisitPurpose() && !city) $('bf-type').value = 'Dalam kota';
    else if (!bTypeManual && (city || school)) $('bf-type').value = guessType(city, school);
    var lbl = $('bf-school-lbl'); lbl.textContent = t(isVisitPurpose() ? 'a_f_party' : 'a_f_school');
    var out = $('bf-type').value === 'Luar kota';
    $('bf-to-wrap').hidden = !out; $('bf-lodge').hidden = !out;
    $('bf-typehint').textContent = t('a_type_hint');
    var from = $('bf-from').value, to = out ? ($('bf-to').value || from) : from, days = 0;
    if (from && to >= from) { var d = from, g = 0; while (d <= to && g++ < 40) { days++; d = isoAdd(d, 1); } }
    $('bf-info').textContent = days ? t($('bf-pack').checked ? 'a_info' : 'a_info_np', { n: ($('bf-pack').checked ? 1 : 0) + days * 2, d: days }) : '';
  }
  function openB(a) {
    bForm = { id: a ? a.id : '', key: newKey(), partners: a && a.partners.length ? a.partners.map(function (p) { return { name: p.name, phone: p.phone }; }) : [{ name: '', phone: '' }] };
    bTypeManual = !!a;
    $('bf-title').textContent = t(a ? 'a_edit' : 'a_new');
    var dl = $('b-staff'); dl.innerHTML = '';
    ((aData && aData.staff) || []).forEach(function (s) { var o = document.createElement('option'); o.value = s; dl.appendChild(o); });
    var today = todayIso();
    $('bf-school').value = a ? a.school : ''; $('bf-city').value = a ? a.city : ''; $('bf-maps').value = a ? a.maps : '';
    $('bf-type').value = a ? a.type : 'Dalam kota'; setPurpose(a ? a.purpose : 'Edufair');
    $('bf-assign').value = a ? a.assignBy : ((aData && aData.staff && aData.staff[0]) || '');
    $('bf-from').value = a ? a.from : isoAdd(today, 2); $('bf-to').value = a ? a.to : '';
    $('bf-start').value = a ? a.start : ''; $('bf-end').value = a ? a.end : '';
    $('bf-lname').value = a ? a.lodging.name : ''; $('bf-laddr').value = a ? a.lodging.address : ''; $('bf-lmaps').value = a ? a.lodging.maps : '';
    $('bf-notes').value = a ? a.notes : '';
    $('bf-pack').checked = a ? a.packing !== false : true;
    $('bf-packtime').value = a && a.packTime ? a.packTime : '18:00'; packUi(); loadPackFree();
    prioSeg('bf-prio', a && a.prio ? a.prio : 'Penting');
    say('bf-msg', ''); renderPartners(); bRefresh();
    $('bsheet').hidden = false; document.body.style.overflow = 'hidden';
    setTimeout(function () { $('bf-school').focus(); }, 50);
  }
  function openBFrom(r) {
    openB(null);
    if (r.school) $('bf-school').value = r.school;
    if (r.city) $('bf-city').value = r.city;
    if (r.maps) $('bf-maps').value = r.maps;
    if (r.purpose) setPurpose(r.purpose);
    if (r.assign) $('bf-assign').value = r.assign;
    if (r.date) $('bf-from').value = r.date;
    if (r.start) $('bf-start').value = r.start;
    if (r.end) $('bf-end').value = r.end;
    if (r.notes) $('bf-notes').value = r.notes.slice(0, 500);
    bRefresh();
  }
  function ambMsg(r) {
    var warn = [];
    if (!r.school) warn.push(state.lang === 'en' ? 'school name' : 'nama sekolah'); if (!r.hasDate) warn.push(state.lang === 'en' ? 'date' : 'tanggal'); if (!r.hasTime) warn.push(state.lang === 'en' ? 'start time' : 'jam mulai');
    return warn.length ? (state.lang === 'en' ? 'Form opened. Please fill in: ' : 'Form dibuka. Tolong isi: ') + warn.join(', ') + '.' : (state.lang === 'en' ? 'Form opened from the invitation. Check it, then Save.' : 'Form dibuka dari undangan. Cek dulu, lalu Simpan.');
  }
  function closeB() { $('bsheet').hidden = true; bForm = null; syncScroll(); }

  function submitB(ev) {
    ev.preventDefault();
    if (bSaving || !bForm) return;
    readPartners();
    var school = $('bf-school').value.trim(), out = $('bf-type').value === 'Luar kota';
    if (!school) { say('bf-msg', t('a_v_school'), 'err'); return; }
    if (!$('bf-from').value) { say('bf-msg', t('a_v_date'), 'err'); return; }
    if (!$('bf-start').value) { say('bf-msg', t('a_v_start'), 'err'); return; }
    if ($('bf-end').value && $('bf-end').value <= $('bf-start').value) { say('bf-msg', t('k_v_end'), 'err'); return; }
    if (out && $('bf-to').value && $('bf-to').value < $('bf-from').value) { say('bf-msg', t('a_v_to'), 'err'); return; }
    var form = $('bf');
    bSaving = true; lockUi(form, true, '.msg'); say('bf-msg', t('k_saving_long'));
    api('ambSave', {
      key: bForm.key, id: bForm.id || undefined,
      data: {
        school: school, city: $('bf-city').value.trim(), maps: $('bf-maps').value.trim(), type: $('bf-type').value, purpose: getPurpose(), assignBy: $('bf-assign').value.trim(),
        from: $('bf-from').value, to: out ? ($('bf-to').value || $('bf-from').value) : $('bf-from').value, start: $('bf-start').value, end: $('bf-end').value,
        partners: bForm.partners, lodging: { name: $('bf-lname').value.trim(), address: $('bf-laddr').value.trim(), maps: $('bf-lmaps').value.trim() }, notes: $('bf-notes').value.trim(), packing: $('bf-pack').checked, packTime: $('bf-packtime').value || '18:00', prio: prioGet('bf-prio')
      }
    }).then(function (r) {
      bSaving = false; lockUi(form, false, '.msg'); closeB(); ambChanged();
      aScope = 'upcoming'; document.querySelectorAll('[data-ascope]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-ascope') === aScope); });
      say('a-msg', r.syncError ? t('t_sync_warn') : t('a_saved', { n: r.count }), r.syncError ? 'warn' : 'ok'); loadAmb();
    }).catch(function (e) { bSaving = false; lockUi(form, false, '.msg'); say('bf-msg', errText(e), 'err'); });
  }

  // ---------- MC & Moderator ----------
  var mcScope = 'upcoming', mcData = null, mcForm = null, mcSaving = false, MC_KINDS = ['acara', 'latihan', 'gr'];
  function loadMc() {
    var scope = mcScope;
    if (!mcData && !$('mc-msg').textContent) say('mc-msg', t('loading'));
    api('mcList', { scope: scope })
      .then(function (d) { if (scope !== mcScope) return; mcData = d; if ($('mc-msg').textContent === t('loading')) say('mc-msg', ''); renderMc(); })
      .catch(function (e) { if (e && e.code === 'unauthorized') logout(t('err_unauthorized')); else say('mc-msg', errText(e), 'err'); });
  }
  function mcChanged() { calCache = {}; calData = null; jData = null; homeStale = true; }
  function mcSecLine(s, defLoc) {
    var p = el('p', 'line', whenText(s.date, s.start, s.end) + (s.location && s.location !== defLoc ? ' · ' + s.location : '') + ' ');
    if (s.maps) { var m = el('a', 'lnk', t('a_maps')); m.href = s.maps; m.target = '_blank'; m.rel = 'noopener'; p.appendChild(m); }
    return p;
  }
  function renderMc() {
    var box = $('mc-list'); box.innerHTML = '';
    if (!mcData) return;
    if (!mcData.items.length) { box.appendChild(el('p', 'tiny', t('mc_none'))); return; }
    mcData.items.forEach(function (x) {
      var cx = x.status === 'Batal', card = el('div', 'ac' + (cx ? ' cx' : ''));
      card.appendChild(el('h3', '', x.event));
      var meta = el('p', 'meta', ''); meta.appendChild(el('span', 'badge', x.role));
      if (cx) { meta.appendChild(document.createTextNode(' ')); meta.appendChild(el('span', 'badge cx', t('a_badge_cx'))); }
      card.appendChild(meta);
      if (x.organizer) card.appendChild(el('p', 'line', t('mc_by') + ': ' + x.organizer));
      if (x.location) {
        var lp = el('p', 'line', x.location + ' ');
        if (x.maps) { var m = el('a', 'lnk', t('a_maps')); m.href = x.maps; m.target = '_blank'; m.rel = 'noopener'; lp.appendChild(m); }
        card.appendChild(lp);
      }
      [['acara', 'mc_sec_acara'], ['latihan', 'mc_sec_latihan'], ['gr', 'mc_sec_gr']].forEach(function (k) {
        var list = x[k[0]]; if (!list.length) return;
        card.appendChild(el('p', 'mc-h', t(k[1]) + ' (' + list.length + ')'));
        list.forEach(function (s) { card.appendChild(mcSecLine(s, x.location)); });
      });
      if (x.dress) card.appendChild(el('p', 'line', t('mc_dress') + ': ' + x.dress));
      if (x.script) { var sp = el('p', 'line'); var sa = el('a', 'lnk', t('mc_script')); sa.href = x.script; sa.target = '_blank'; sa.rel = 'noopener'; sp.appendChild(sa); card.appendChild(sp); }
      if (x.contact || x.phone) {
        var pr = el('div', 'pr'); pr.appendChild(el('span', '', [x.contact, x.phone ? '+' + x.phone : ''].filter(Boolean).join(' · ')));
        if (x.phone) { var w = el('a', 'wa', t('mc_wa')); w.href = waLink(x.phone, 'Halo, aku Noel, ' + x.role + ' untuk ' + x.event + '. Mau konfirmasi jadwalnya ya. Terima kasih'); w.target = '_blank'; w.rel = 'noopener'; pr.appendChild(w); }
        var pl = el('div', 'plist'); pl.appendChild(pr); card.appendChild(pl);
      }
      if (x.notes) card.appendChild(el('p', 'line', x.notes));
      if (cx && x.cancelReason) card.appendChild(el('p', 'line', t('a_reason') + ': ' + x.cancelReason));
      if (!cx) {
        var last = ''; MC_KINDS.forEach(function (k) { x[k].forEach(function (s) { if (s.date > last) last = s.date; }); });
        if (last >= mcData.today) {
          var bar = el('div', 'bar');
          var b1 = el('button', 'btn ghost sm', t('k_edit')); b1.type = 'button'; b1.addEventListener('click', function () { openMc(x); }); bar.appendChild(b1);
          var b2 = el('button', 'btn ghost sm', t('mc_cancel')); b2.type = 'button'; b2.addEventListener('click', function () { cancelMc(x, b2); }); bar.appendChild(b2);
          card.appendChild(bar);
        }
      }
      box.appendChild(card);
    });
  }
  function cancelMc(x, btn) {
    var reason = window.prompt(t('mc_cancel_ask', { x: x.event }), '');
    if (reason === null) return;
    btn.disabled = true; say('mc-msg', t('k_saving'));
    api('mcCancel', { id: x.id, reason: reason.trim() })
      .then(function (r) { mcChanged(); say('mc-msg', r.syncError ? t('k_sync_err') : t('mc_cancelled'), r.syncError ? 'warn' : 'ok'); loadMc(); })
      .catch(function (e) { btn.disabled = false; say('mc-msg', errText(e), 'err'); });
  }
  // baris sesi (tanggal, jam, lokasi, maps) untuk acara / latihan / grand rehearsal
  function renderMcRows(kind) {
    var box = $('mcf-' + kind); box.innerHTML = '';
    mcForm[kind].forEach(function (s, i) {
      var row = el('div', 'mcrow'); row.setAttribute('data-i', String(i));
      var g = el('div', 'grid3');
      var mk = function (lbl, type, key, val) { var l = el('label', 'fl'); l.appendChild(el('span', '', lbl)); var inp = el('input'); inp.type = type; inp.value = val || ''; inp.setAttribute('data-k', key); l.appendChild(inp); return l; };
      g.appendChild(mk(t('a_f_from'), 'date', 'date', s.date)); g.appendChild(mk(t('f_start'), 'time', 'start', s.start)); g.appendChild(mk(t('f_end'), 'time', 'end', s.end));
      row.appendChild(g);
      var l1 = mk(t('mc_row_loc'), 'text', 'location', s.location); l1.querySelector('input').maxLength = 200; row.appendChild(l1);
      var l2 = mk(t('mc_row_maps'), 'url', 'maps', s.maps); l2.querySelector('input').maxLength = 500; row.appendChild(l2);
      if (kind !== 'acara' || mcForm[kind].length > 1) {
        var x = el('button', 'btn ghost sm x', '✕'); x.type = 'button'; x.setAttribute('aria-label', t('k_rm'));
        x.addEventListener('click', function () { readMcRows(); mcForm[kind].splice(i, 1); renderMcRows(kind); mcInfo(); });
        row.appendChild(x);
      }
      box.appendChild(row);
    });
  }
  function readMcRows() {
    MC_KINDS.forEach(function (kind) {
      mcForm[kind] = [].map.call($('mcf-' + kind).querySelectorAll('.mcrow'), function (r) {
        var g = function (k) { return r.querySelector('[data-k=' + k + ']').value.trim(); };
        return { date: g('date'), start: g('start'), end: g('end'), location: g('location'), maps: g('maps') };
      });
    });
  }
  function mcInfo() {
    readMcRows();
    var n = 0; MC_KINDS.forEach(function (k) { mcForm[k].forEach(function (s) { if (s.date && s.start) n++; }); });
    $('mcf-info').textContent = n ? t('mc_info', { n: n }) : '';
  }
  function openMc(x) {
    var blank = function () { return { date: '', start: '', end: '', location: '', maps: '' }; };
    var cp = function (l) { return l.map(function (s) { return { date: s.date, start: s.start, end: s.end, location: s.location, maps: s.maps }; }); };
    mcForm = { id: x ? x.id : '', key: newKey(), acara: x && x.acara.length ? cp(x.acara) : [blank()], latihan: x ? cp(x.latihan) : [], gr: x ? cp(x.gr) : [] };
    $('mcf-title').textContent = t(x ? 'mc_edit' : 'mc_new');
    var dl = $('mc-orgs'); dl.innerHTML = '';
    ((mcData && mcData.orgs) || []).forEach(function (s) { var o = document.createElement('option'); o.value = s; dl.appendChild(o); });
    $('mcf-event').value = x ? x.event : ''; $('mcf-role').value = x ? x.role : 'MC'; $('mcf-org').value = x ? x.organizer : '';
    $('mcf-loc').value = x ? x.location : ''; $('mcf-maps').value = x ? x.maps : '';
    $('mcf-contact').value = x ? x.contact : ''; $('mcf-phone').value = x ? x.phone : '';
    $('mcf-dress').value = x ? x.dress : ''; $('mcf-script').value = x ? x.script : ''; $('mcf-notes').value = x ? x.notes : '';
    prioSeg('mcf-prio', x && x.prio ? x.prio : 'Penting');
    say('mcf-msg', ''); MC_KINDS.forEach(renderMcRows); mcInfo();
    $('mcsheet').hidden = false; document.body.style.overflow = 'hidden';
    setTimeout(function () { $('mcf-event').focus(); }, 50);
  }
  function closeMc() { $('mcsheet').hidden = true; mcForm = null; syncScroll(); }
  function submitMc(ev) {
    ev.preventDefault();
    if (mcSaving || !mcForm) return;
    readMcRows();
    var event = $('mcf-event').value.trim();
    if (!event) { say('mcf-msg', t('mc_v_event'), 'err'); return; }
    var bad = false;
    MC_KINDS.forEach(function (k) {
      mcForm[k] = mcForm[k].filter(function (s) { return s.date || s.start || s.end || s.location || s.maps; });
      mcForm[k].forEach(function (s) { if (!s.date || !s.start || (s.end && s.end <= s.start)) bad = true; });
    });
    if (!mcForm.acara.length) { say('mcf-msg', t('mc_v_acara'), 'err'); return; }
    if (bad) { say('mcf-msg', t('mc_v_row'), 'err'); return; }
    var form = $('mcf');
    mcSaving = true; lockUi(form, true, '.msg'); say('mcf-msg', t('k_saving_long'));
    api('mcSave', {
      key: mcForm.key, id: mcForm.id || undefined,
      data: { event: event, role: $('mcf-role').value, organizer: $('mcf-org').value.trim(), location: $('mcf-loc').value.trim(), maps: $('mcf-maps').value.trim(),
        contact: $('mcf-contact').value.trim(), phone: $('mcf-phone').value.trim(), dress: $('mcf-dress').value.trim(), script: $('mcf-script').value.trim(),
        notes: $('mcf-notes').value.trim(), prio: prioGet('mcf-prio'), acara: mcForm.acara, latihan: mcForm.latihan, gr: mcForm.gr }
    }).then(function (r) {
      mcSaving = false; lockUi(form, false, '.msg'); closeMc(); mcChanged();
      mcScope = 'upcoming'; document.querySelectorAll('[data-mcscope]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-mcscope') === mcScope); });
      say('mc-msg', r.syncError ? t('t_sync_warn') : t('mc_saved', { n: r.count }), r.syncError ? 'warn' : 'ok'); loadMc();
    }).catch(function (e) { mcSaving = false; lockUi(form, false, '.msg'); say('mcf-msg', errText(e), 'err'); });
  }

  // ---------- to-do ----------
  var tdData = null, tdScope = 'today', tdForm = null, tdSaving = false;
  function tdFmt(iso) { var p = parseIso(iso); return p ? p.d + ' ' + (MONTHS[state.lang][p.m - 1] || '').slice(0, 3) : iso; }
  function tdGroup(x, today) {
    if (x.due && x.due < today) return 'late';
    if ((x.due && x.due === today) || (x.plan && x.plan <= today)) return 'today';
    if (x.due || x.plan) return 'next';
    return 'none';
  }
  function loadTodo() {
    if (!tdData && !$('td-msg').textContent) say('td-msg', t('loading'));
    api('tugasList', {})
      .then(function (d) { tdData = d; if ($('td-msg').textContent === t('loading')) say('td-msg', ''); renderTodo(); })
      .catch(function (e) { if (e && e.code === 'unauthorized') logout(t('err_unauthorized')); else say('td-msg', errText(e), 'err'); });
  }
  function tdSet(d) { tdData = d; homeStale = true; renderTodo(); }
  function renderTodo() {
    var box = $('td-list');
    if (!box) return;
    box.innerHTML = '';
    if (!tdData) return;
    var today = tdData.today, open = tdData.items.filter(function (x) { return !x.done; }), done = tdData.items.filter(function (x) { return x.done; });
    var by = function (a, b) { var ra = PRANK[a.prio] != null ? PRANK[a.prio] : 1, rb = PRANK[b.prio] != null ? PRANK[b.prio] : 1; if (ra !== rb) return ra - rb; var ka = a.due || a.plan || '9999', kb = b.due || b.plan || '9999'; return ka < kb ? -1 : ka > kb ? 1 : 0; };
    var sections = [];
    if (tdScope === 'done') sections.push([null, done]);
    else {
      var g = { late: [], today: [], next: [], none: [] };
      open.sort(by).forEach(function (x) { g[tdGroup(x, today)].push(x); });
      sections.push(['td_g_late', g.late], ['td_g_today', g.today]);
      if (tdScope === 'all') sections.push(['td_g_next', g.next], ['td_g_none', g.none]);
    }
    var any = false;
    sections.forEach(function (s) {
      if (!s[1].length) return;
      any = true;
      if (s[0]) box.appendChild(el('h3', 'mini', t(s[0]) + ' (' + s[1].length + ')'));
      s[1].forEach(function (x) { box.appendChild(tdRow(x, today)); });
    });
    if (!any) box.appendChild(el('p', 'tiny', t(tdScope === 'done' ? 'td_none_done' : tdScope === 'today' ? 'td_none_today' : 'td_none')));
  }
  function tdRow(x, today) {
    var row = el('div', 'tdrow' + prioCls(x.prio) + (x.done ? ' done' : ''));
    var cb = el('input'); cb.type = 'checkbox'; cb.checked = x.done; cb.setAttribute('aria-label', t('td_mark'));
    cb.addEventListener('change', function () {
      cb.disabled = true;
      api('tugasDone', { id: x.id, done: cb.checked }).then(tdSet)
        .catch(function (e) { cb.disabled = false; cb.checked = !cb.checked; say('td-msg', errText(e), 'err'); });
    });
    var w = el('div', 'w'); w.appendChild(el('b', '', x.title)); if (x.prio === 'Penting') w.appendChild(el('span', 'ptag', t('prio_Penting')));
    var chips = el('div', 'chips2');
    if (x.plan) chips.appendChild(el('span', 'badge' + (x.plan < today && !x.done ? ' cx' : ''), t('td_plan') + ' ' + tdFmt(x.plan) + (x.time && x.timeFor === 'plan' ? ' · ' + x.time : '')));
    if (x.due) chips.appendChild(el('span', 'badge' + (x.due < today && !x.done ? ' cx' : x.due === today ? ' mk' : ''), t('td_due') + ' ' + tdFmt(x.due) + (x.time && x.timeFor === 'due' ? ' · ' + x.time : '')));
    if (chips.childNodes.length) w.appendChild(chips);
    if (x.notes) w.appendChild(el('small', '', x.notes));
    var bar = el('div', 'tdbar');
    if (!x.done) { var e = el('button', 'btn ghost sm', t('k_edit')); e.type = 'button'; e.addEventListener('click', function () { openTd(x); }); bar.appendChild(e); }
    var d = el('button', 'btn ghost sm', t('k_del')); d.type = 'button';
    d.addEventListener('click', function () {
      if (!window.confirm(t('td_del_confirm', { x: x.title }))) return;
      d.disabled = true;
      api('tugasDelete', { id: x.id }).then(tdSet).catch(function (er) { d.disabled = false; say('td-msg', errText(er), 'err'); });
    });
    bar.appendChild(d);
    row.appendChild(cb); row.appendChild(w); row.appendChild(bar);
    return row;
  }
  function openTd(x) {
    tdForm = { id: x ? x.id : '', key: newKey() };
    $('tdf-title').textContent = t(x ? 'td_edit' : 'td_new');
    $('tdf-title-in').value = x ? x.title : ''; $('tdf-plan').value = x ? x.plan : ''; $('tdf-due').value = x ? x.due : ''; $('tdf-notes').value = x ? x.notes : '';
    $('tdf-time').value = x && x.time ? x.time : '';
    prioSeg('tdf-prio', x && x.prio ? x.prio : 'Sedang');
    tdForm.timeFor = x && x.time ? x.timeFor : '';
    var rbox = $('tdf-rem'); rbox.innerHTML = '';
    [120, 60, 30].forEach(function (m) {
      var lb = el('label', 'chip-c'), cb = document.createElement('input'); cb.type = 'checkbox'; cb.value = String(m);
      cb.checked = x ? (x.reminders || []).indexOf(m) >= 0 : true;
      lb.appendChild(cb); lb.appendChild(document.createTextNode(t('td_r' + m))); rbox.appendChild(lb);
    });
    tdTimeUi(); $('tdf-free').hidden = true;
    say('tdf-msg', '');
    $('tdsheet').hidden = false; document.body.style.overflow = 'hidden';
    setTimeout(function () { $('tdf-title-in').focus(); }, 50);
  }
  function tdSuggest() {
    var box = $('tdf-free'), due = $('tdf-due').value;
    box.hidden = false; box.innerHTML = '';
    if (!due) { box.appendChild(el('div', 'free-l', t('td_slots_need'))); return; }
    var b = $('tdf-slots'); b.disabled = true; box.appendChild(el('div', 'free-l', t('trv_busy')));
    api('tugasSlots', { due: due, dur: Number($('tdf-dur').value) || 60 }).then(function (r) {
      b.disabled = false; box.innerHTML = '';
      if (r.past) { box.appendChild(el('div', 'free-l', t('td_slots_past'))); return; }
      box.appendChild(el('div', 'free-l', t(r.slots.length ? 'td_slots_lbl' : 'td_slots_none')));
      var row = el('div', 'chips');
      r.slots.forEach(function (s) {
        var c = el('button', 'chip-b', tdFmt(s.date) + ' ' + s.start + '-' + s.end); c.type = 'button';
        c.addEventListener('click', function () { $('tdf-plan').value = s.date; $('tdf-time').value = s.start; tdTimeUi(); });
        row.appendChild(c);
      });
      box.appendChild(row);
    }).catch(function (e) { b.disabled = false; box.innerHTML = ''; box.appendChild(el('div', 'msg err', errText(e))); });
  }
  // tampilkan pilihan jam & pengingat sesuai isian
  function tdTimeUi() {
    var has = !!$('tdf-time').value, plan = $('tdf-plan').value, due = $('tdf-due').value;
    $('tdf-remw').hidden = !has;
    var both = has && plan && due, sel = $('tdf-for'), cur = sel.value || (tdForm && tdForm.timeFor) || '';
    $('tdf-forw').hidden = !both;
    sel.innerHTML = '';
    [['due', t('td_due')], ['plan', t('td_plan')]].forEach(function (o) { var op = el('option', '', o[1]); op.value = o[0]; sel.appendChild(op); });
    sel.value = cur === 'plan' ? 'plan' : 'due';
  }
  function closeTd() { $('tdsheet').hidden = true; tdForm = null; syncScroll(); }
  function saveTd(payload, onErr) {
    return api('tugasSave', payload).then(tdSet).catch(onErr);
  }
  function submitTd(ev) {
    ev.preventDefault();
    if (tdSaving || !tdForm) return;
    if (!$('tdf-title-in').value.trim()) { say('tdf-msg', t('td_v_title'), 'err'); return; }
    var plan = $('tdf-plan').value, due = $('tdf-due').value, time = $('tdf-time').value, tfor = 'due', rems = [];
    if (plan && due && plan > due) { say('tdf-msg', t('td_v_order'), 'err'); return; }
    if (time) {
      if (!plan && !due) { say('tdf-msg', t('td_v_time'), 'err'); return; }
      tfor = plan && due ? $('tdf-for').value : (plan ? 'plan' : 'due');
      rems = [].filter.call($('tdf-rem').querySelectorAll('input:checked'), function () { return true; }).map(function (c) { return Number(c.value); });
    }
    var form = $('tdf'); tdSaving = true; lockUi(form, true, '.msg'); say('tdf-msg', t('saving'));
    saveTd({ id: tdForm.id || undefined, key: tdForm.key, title: $('tdf-title-in').value.trim(), notes: $('tdf-notes').value.trim(), plan: plan, due: due, time: time, timeFor: tfor, reminders: rems, prio: prioGet('tdf-prio') }, function (e) { tdSaving = false; lockUi(form, false, '.msg'); say('tdf-msg', errText(e), 'err'); })
      .then(function () { if (!tdSaving) return; tdSaving = false; lockUi(form, false, '.msg'); closeTd(); });
  }
  function quickTd(ev) {
    ev.preventDefault();
    var v = $('td-q').value.trim();
    if (!v) return;
    var today = tdData ? tdData.today : todayIso();
    $('td-q').value = '';
    saveTd({ key: newKey(), title: v, plan: tdScope === 'today' ? today : '' }, function (e) { $('td-q').value = v; say('td-msg', errText(e), 'err'); });
  }

  // ---------- meeting ----------
  var mData = null, mScope = 'upcoming', mForm = null, mSaving = false, mMode = 'Online';
  var MEET_TAG = '[Meeting] ';
  function parseMeetItem(it) {
    var lines = String(it.notes || '').split('\n'), i = 0, event = '', people = [];
    if (/^Acara: /.test(lines[i] || '')) { event = lines[i].slice(7); i++; }
    if (/^Peserta: /.test(lines[i] || '')) {
      lines[i].slice(9).split(/,\s+/).forEach(function (e) { var m = e.match(/^(.*?)(?:\s*\(([^()\s]+@[^()\s]+)\))?$/); if (m && m[1].trim()) people.push({ name: m[1].trim(), email: m[2] || '' }); });
      i++;
    }
    return { id: it.id, event: event || String(it.title || '').replace(MEET_TAG, ''), participants: people, mode: it.mode || 'Online', date: it.date, start: it.start, end: it.end,
      location: it.mode === 'Online' ? '' : it.location, maps: it.maps, notes: lines.slice(i).join('\n').replace(/^\n+/, ''), meet: it.meet || '', prio: it.prio || 'Sedang', invite: !!(it.guests && it.guests.length), status: it.status };
  }
  function loadMeeting() {
    var scope = mScope;
    if (!mData && !$('m-msg').textContent) say('m-msg', t('loading'));
    api('meetingList', { scope: scope })
      .then(function (d) { if (scope !== mScope) return; mData = d; if ($('m-msg').textContent === t('loading')) say('m-msg', ''); renderMeeting(); })
      .catch(function (e) { if (e && e.code === 'unauthorized') logout(t('err_unauthorized')); else say('m-msg', errText(e), 'err'); });
  }
  function meetChanged() { calCache = {}; calData = null; jData = null; homeStale = true; mData = null; }
  function renderMeeting() {
    var box = $('m-list');
    if (!box) return;
    box.innerHTML = '';
    if (!mData) return;
    if (!mData.items.length) { box.appendChild(el('p', 'tiny', t('m_none'))); return; }
    mData.items.forEach(function (m) {
      var cx = m.status === 'Batal', card = el('div', 'ac' + (cx ? ' cx' : ''));
      card.appendChild(el('h3', '', m.event));
      var meta = el('p', 'meta', dayLabel(m.ymd) + ' \u00b7 ' + m.start + (m.end ? '\u2013' + m.end : '') + ' WIB ');
      meta.appendChild(el('span', 'badge ' + (m.mode === 'Online' ? 'on' : ''), t(m.mode === 'Online' ? 'm_online' : 'm_offline')));
      if (cx) { meta.appendChild(document.createTextNode(' ')); meta.appendChild(el('span', 'badge cx', t('a_badge_cx'))); }
      card.appendChild(meta);
      if (m.participants.length) card.appendChild(el('p', 'line', t('m_with') + ': ' + m.participants.map(function (p) { return p.name; }).join(', ')));
      if (m.mode === 'Online') {
        var pl = el('p', 'line');
        if (m.meet) { var a = el('a', 'lnk', m.meet.replace(/^https:\/\//, '')); a.href = m.meet; a.target = '_blank'; a.rel = 'noopener'; pl.appendChild(a); }
        else pl.appendChild(el('span', 'tiny', t('m_nolink')));
        card.appendChild(pl);
      } else {
        if (m.location) card.appendChild(el('p', 'line', m.location));
        var mu = safeUrl(m.maps);
        if (mu) { var ma = el('a', 'lnk', t('maps')); ma.href = mu; ma.target = '_blank'; ma.rel = 'noopener'; var p0 = el('p', 'line'); p0.appendChild(ma); card.appendChild(p0); }
      }
      if (m.notes) card.appendChild(el('p', 'line', m.notes));
      var bar = el('div', 'bar');
      var mk = function (label, fn, cls) { var b = el('button', 'btn ' + (cls || 'ghost') + ' sm', label); b.type = 'button'; b.addEventListener('click', function () { fn(b); }); bar.appendChild(b); };
      if (!cx) {
        if (m.mode === 'Online' && m.meet) { mk(t('m_join'), function () { window.open(m.meet, '_blank', 'noopener'); }, 'primary'); mk(t('m_copy'), function () { copyText(m.meet, t('m_copied'), 'm-msg'); }); }
        if (m.mode === 'Online' && !m.meet) mk(t('m_mklink'), function (b) { makeLink(m, b); });
        mk(t('k_edit'), function () { openMt(m); });
        mk(t('m_invite_mail'), function () { pendingEvent = m.id; switchTab('surat'); showCompose(); });
        mk(t('a_cancel'), function (b) { setMeetStatus(m, 'Batal', b); });
      } else {
        mk(t('j_restore'), function (b) { setMeetStatus(m, 'Aktif', b); });
      }
      card.appendChild(bar);
      box.appendChild(card);
    });
  }
  function makeLink(m, btn) {
    btn.disabled = true; say('m-msg', t('m_making'));
    api('meetingLink', { id: m.id })
      .then(function () { meetChanged(); loadMeeting(); say('m-msg', t('m_made'), 'ok'); })
      .catch(function (e) { btn.disabled = false; say('m-msg', errText(e), 'err'); });
  }
  function setMeetStatus(m, status, btn) {
    if (status === 'Batal' && !window.confirm(t('j_confirm_cancel', { t: m.event }))) return;
    btn.disabled = true; say('m-msg', t('saving'));
    api('jadwalStatus', { id: m.id, status: status })
      .then(function (r) { meetChanged(); loadMeeting(); say('m-msg', r.syncError ? t('j_sync_err') + r.syncError : '', r.syncError ? 'err' : ''); })
      .catch(function (e) { btn.disabled = false; say('m-msg', errText(e), 'err'); });
  }
  function mtTitle() {
    var ppl = readMtPeople().filter(function (p) { return p.name || p.email; }).map(function (p) { return p.name || p.email.split('@')[0]; });
    var shown = ppl.length > 4 ? ppl.slice(0, 4).join(', ') + ' +' + (ppl.length - 4) : ppl.join(', ');
    return MEET_TAG + ($('mtf-event').value.trim() || '\u2026') + (shown ? ' - ' + shown : '') + ' - ' + mMode;
  }
  function mtRefresh() {
    $('mtf-off').hidden = mMode !== 'Offline'; $('mtf-onhint').hidden = mMode !== 'Online';
    document.querySelectorAll('.seg-m').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-mmode') === mMode); });
    $('mtf-title-prev').textContent = t('m_title_prev') + ' ' + mtTitle();
  }
  function readMtPeople() {
    return Array.prototype.map.call($('mtf-people').querySelectorAll('.prow'), function (r) {
      return { name: r.querySelector('[data-p=name]').value.trim(), email: r.querySelector('[data-p=email]').value.trim() };
    });
  }
  function renderMtPeople(list) {
    var box = $('mtf-people'); box.innerHTML = '';
    var dl = $('mtf-names'); dl.innerHTML = '';
    (cData || []).forEach(function (c) { var o = document.createElement('option'); o.value = c.name; dl.appendChild(o); });
    list.forEach(function (p, i) {
      var row = el('div', 'prow');
      var n = el('input'); n.type = 'text'; n.maxLength = 80; n.value = p.name; n.setAttribute('data-p', 'name'); n.setAttribute('list', 'mtf-names'); n.placeholder = t('m_pname');
      var e = el('input'); e.type = 'email'; e.maxLength = 120; e.value = p.email; e.setAttribute('data-p', 'email'); e.placeholder = t('m_pemail');
      n.addEventListener('change', function () {
        var c = (cData || []).filter(function (x) { return x.name.toLowerCase() === n.value.trim().toLowerCase(); })[0];
        if (c && !e.value) e.value = c.email || '';
        mtRefresh();
      });
      [n, e].forEach(function (x) { x.addEventListener('input', mtRefresh); });
      var rm = el('button', 'btn ghost sm', '\u00d7'); rm.type = 'button'; rm.setAttribute('aria-label', t('btn_remove'));
      rm.addEventListener('click', function () { var cur = readMtPeople(); cur.splice(i, 1); renderMtPeople(cur); mtRefresh(); });
      row.appendChild(n); row.appendChild(e); row.appendChild(rm); box.appendChild(row);
    });
  }
  function openMt(m) {
    mForm = { id: m ? m.id : '', key: newKey() };
    mMode = m ? m.mode : 'Online';
    $('mtf-title').textContent = t(m ? 'm_edit' : 'm_new');
    $('mtf-event').value = m ? m.event : ''; $('mtf-date').value = m ? m.date : (jData ? jData.today : todayIso());
    $('mtf-start').value = m ? m.start : ''; $('mtf-end').value = m ? m.end : '';
    $('mtf-loc').value = m ? m.location : ''; $('mtf-maps').value = m ? m.maps : ''; $('mtf-notes').value = m ? m.notes : '';
    $('mtf-invite').checked = m ? !!m.invite : false;
    prioSeg('mtf-prio', m && m.prio ? m.prio : 'Sedang');
    if (!cData) loadKontak();
    renderMtPeople(m && m.participants.length ? m.participants : [{ name: '', email: '' }]);
    say('mtf-msg', ''); mtRefresh();
    $('mtsheet').hidden = false; document.body.style.overflow = 'hidden';
    setTimeout(function () { $('mtf-event').focus(); }, 50);
  }
  function closeMt() { $('mtsheet').hidden = true; mForm = null; syncScroll(); }
  function submitMt(ev) {
    ev.preventDefault();
    if (mSaving || !mForm) return;
    if (!$('mtf-event').value.trim()) { say('mtf-msg', t('m_v_event'), 'err'); return; }
    if (!$('mtf-date').value) { say('mtf-msg', t('a_v_date'), 'err'); return; }
    if (!$('mtf-start').value) { say('mtf-msg', t('a_v_start'), 'err'); return; }
    if ($('mtf-end').value && $('mtf-end').value <= $('mtf-start').value) { say('mtf-msg', t('k_v_end'), 'err'); return; }
    var form = $('mtf'); mSaving = true; lockUi(form, true, '.msg'); say('mtf-msg', t('m_saving'));
    api('meetingSave', {
      id: mForm.id || undefined, key: mForm.key,
      data: { event: $('mtf-event').value.trim(), mode: mMode, participants: readMtPeople(), date: $('mtf-date').value, start: $('mtf-start').value, end: $('mtf-end').value,
        location: $('mtf-loc').value.trim(), maps: $('mtf-maps').value.trim(), notes: $('mtf-notes').value.trim(), invite: $('mtf-invite').checked, prio: prioGet('mtf-prio') }
    }).then(function (r) {
      mSaving = false; lockUi(form, false, '.msg'); closeMt(); meetChanged();
      mScope = 'upcoming'; document.querySelectorAll('[data-mscope]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-mscope') === 'upcoming'); });
      loadMeeting();
      var warn = r.syncError ? t('j_sync_err') + r.syncError : (r.meetError ? t('m_meet_err') + r.meetError : '');
      say('m-msg', warn || t('m_saved'), warn ? 'err' : 'ok');
    }).catch(function (e) { mSaving = false; lockUi(form, false, '.msg'); say('mtf-msg', errText(e), 'err'); });
  }

  // ---------- kontak ----------
  var cData = null, cForm = null, cSaving = false, pkSel = {}, pendingContact = null;

  function waNum(phone) {
    var d = String(phone || '').replace(/\D/g, '');
    if (!d) return '';
    if (d.charAt(0) === '0') d = '62' + d.slice(1); else if (d.charAt(0) === '8') d = '62' + d;
    return d;
  }
  function fullName(c) {
    var back = String(c.back || '').replace(/^[\s,]+/, '').trim(), front = [c.title, c.front].filter(Boolean).join(' ');
    return (front ? front + ' ' : '') + c.name + (back ? ', ' + back : '');
  }
  function contactMatch(c, q) {
    q = String(q || '').trim().toLowerCase();
    if (!q) return true;
    return [c.name, c.email, c.org, c.role, c.full].join(' ').toLowerCase().indexOf(q) >= 0;
  }
  function loadKontak(force) {
    if (cData && !force) { renderKontak(); return; }
    if (!cData) say('c-msg', t('loading'));
    api('kontakList', {})
      .then(function (d) { cData = d.items; if ($('c-msg').textContent === t('loading')) say('c-msg', ''); renderKontak(); renderPk(); })
      .catch(function (e) { if (e && e.code === 'unauthorized') logout(t('err_unauthorized')); else say('c-msg', errText(e), 'err'); });
  }
  function renderKontak() {
    var box = $('c-list');
    if (!box) return;
    box.innerHTML = '';
    if (!cData) return;
    var list = cData.filter(function (c) { return contactMatch(c, $('c-q').value); });
    if (!list.length) { box.appendChild(el('p', 'tiny', t(cData.length ? 'c_nomatch' : 'c_none'))); return; }
    list.forEach(function (c) {
      var card = el('div', 'cc');
      card.appendChild(el('h3', '', c.full));
      var meta = [c.role, c.org].filter(Boolean).join(' · ');
      if (meta) card.appendChild(el('p', 'meta', meta));
      if (c.email) { var p1 = el('p', 'line'); var a = el('a', 'lnk', c.email); a.href = 'mailto:' + c.email; p1.appendChild(a); card.appendChild(p1); }
      if (c.phone) {
        var p2 = el('p', 'line', c.phone + ' '); var n = waNum(c.phone);
        if (n) { var w = el('a', 'wa', 'WhatsApp'); w.href = 'https://wa.me/' + n; w.target = '_blank'; w.rel = 'noopener'; p2.appendChild(w); }
        card.appendChild(p2);
      }
      if (c.notes) card.appendChild(el('p', 'line', c.notes));
      var bar = el('div', 'bar');
      var mk = function (label, fn) { var b = el('button', 'btn ghost sm', label); b.type = 'button'; b.addEventListener('click', function () { fn(b); }); bar.appendChild(b); };
      if (c.email) mk(t('c_write'), function () { pendingContact = c; switchTab('surat'); showCompose(); });
      mk(t('k_edit'), function () { openCt(c); });
      mk(t('k_del'), function (b) { delCt(c, b); });
      card.appendChild(bar);
      box.appendChild(card);
    });
  }
  function ctPreview() {
    $('ctf-full').textContent = fullName({ name: $('ctf-name').value.trim() || '…', title: $('ctf-title-sel').value, front: $('ctf-front').value.trim(), back: $('ctf-back').value.trim() });
  }
  function openCt(c) {
    cForm = { id: c ? c.id : '' };
    $('ctf-title').textContent = t(c ? 'c_edit' : 'c_new');
    $('ctf-name').value = c ? c.name : ''; $('ctf-title-sel').value = c ? c.title : ''; $('ctf-front').value = c ? c.front : ''; $('ctf-back').value = c ? c.back : '';
    $('ctf-email').value = c ? c.email : ''; $('ctf-org').value = c ? c.org : ''; $('ctf-role').value = c ? c.role : ''; $('ctf-phone').value = c ? c.phone : ''; $('ctf-notes').value = c ? c.notes : '';
    say('ctf-msg', ''); ctPreview();
    $('ctsheet').hidden = false; document.body.style.overflow = 'hidden';
    setTimeout(function () { $('ctf-name').focus(); }, 50);
  }
  function closeCt() { $('ctsheet').hidden = true; cForm = null; syncScroll(); }
  function submitCt(ev) {
    ev.preventDefault();
    if (cSaving || !cForm) return;
    if (!$('ctf-name').value.trim()) { say('ctf-msg', t('c_v_name'), 'err'); return; }
    var form = $('ctf'); cSaving = true; lockUi(form, true, '.msg'); say('ctf-msg', t('k_saving'));
    api('kontakSave', {
      id: cForm.id || undefined, name: $('ctf-name').value.trim(), title: $('ctf-title-sel').value, front: $('ctf-front').value.trim(), back: $('ctf-back').value.trim(),
      email: $('ctf-email').value.trim(), org: $('ctf-org').value.trim(), role: $('ctf-role').value.trim(), phone: $('ctf-phone').value.trim(), notes: $('ctf-notes').value.trim()
    }).then(function (d) { cSaving = false; lockUi(form, false, '.msg'); cData = d.items; closeCt(); renderKontak(); renderPk(); say('c-msg', t('c_saved'), 'ok'); })
      .catch(function (e) { cSaving = false; lockUi(form, false, '.msg'); say('ctf-msg', errText(e), 'err'); });
  }
  function delCt(c, btn) {
    if (!window.confirm(t('c_del_confirm', { x: c.full }))) return;
    btn.disabled = true;
    api('kontakDelete', { id: c.id })
      .then(function (d) { cData = d.items; renderKontak(); renderPk(); say('c-msg', t('c_deleted'), 'ok'); })
      .catch(function (e) { btn.disabled = false; say('c-msg', errText(e), 'err'); });
  }
  function applyPendingContact() {
    if (pendingDraft && sCtx) {
      var dr = pendingDraft; pendingDraft = null;
      $('s-to').value = dr.to; $('s-nama').value = dr.nama; $('s-lang').value = dr.lang;
      $('s-subject').value = dr.subject; $('s-body').value = dr.body;
      ['s-to', 's-nama', 's-lang', 's-subject', 's-body'].forEach(function (id) { $(id).dispatchEvent(new Event('input')); });
    }
    if (!pendingContact || !sCtx) return;
    var c = pendingContact; pendingContact = null;
    $('s-to').value = c.email; $('s-nama').value = c.full;
    ['s-to', 's-nama'].forEach(function (id) { $(id).dispatchEvent(new Event('input')); });
  }

  // ----- pilih kontak di surat -----
  function openPk() {
    pkSel = {}; $('pk-q').value = ''; say('pk-msg', '');
    $('pksheet').hidden = false; document.body.style.overflow = 'hidden';
    if (!cData) { say('pk-msg', t('loading')); loadKontak(); } else renderPk();
  }
  function closePk() { $('pksheet').hidden = true; syncScroll(); }
  function renderPk() {
    var box = $('pk-list');
    if (!box || $('pksheet').hidden) return;
    if (cData && $('pk-msg').textContent === t('loading')) say('pk-msg', '');
    box.innerHTML = '';
    if (!cData) return;
    var list = cData.filter(function (c) { return contactMatch(c, $('pk-q').value); });
    if (!list.length) { box.appendChild(el('p', 'tiny', t(cData.length ? 'c_nomatch' : 'c_none_pk'))); return; }
    list.forEach(function (c) {
      var row = el('label', 'pkrow'), cb = el('input'); cb.type = 'checkbox'; cb.disabled = !c.email; cb.checked = !!pkSel[c.id];
      cb.addEventListener('change', function () { if (cb.checked) pkSel[c.id] = true; else delete pkSel[c.id]; });
      var w = el('div', '', c.full); w.appendChild(el('small', '', c.email || t('c_no_email')));
      row.appendChild(cb); row.appendChild(w); box.appendChild(row);
    });
  }
  function usePk(field) {
    var chosen = (cData || []).filter(function (c) { return pkSel[c.id] && c.email; });
    if (!chosen.length) { say('pk-msg', t('pk_none'), 'err'); return; }
    var input = $(field), have = String(input.value).split(/[,;\s]+/).filter(Boolean).map(function (x) { return x.toLowerCase(); });
    chosen.forEach(function (c) { if (have.indexOf(c.email.toLowerCase()) < 0) have.push(c.email); });
    input.value = have.join(', ');
    if (field === 's-to' && chosen.length === 1 && !$('s-nama').value.trim()) $('s-nama').value = chosen[0].full;
    ['s-to', 's-cc', 's-nama'].forEach(function (id) { $(id).dispatchEvent(new Event('input')); });
    closePk();
  }

  // ----- RSVP -----
  var rvData = null, rvOpen = {};
  var RV_L = { Hadir: 'rv_yes', 'Tidak hadir': 'rv_no', Mungkin: 'rv_maybe', Menunggu: 'rv_wait' };
  function rsvpBase() { return location.href.split(/[?#]/)[0]; }
  function onRsvpToggle() {
    $('s-rsvp-box').hidden = !$('s-rsvp').checked;
    disarm();
  }
  function loadRsvp() {
    api('rsvpList', {}).then(function (d) { rvData = d; renderRsvp(); }).catch(function () { /* opsional */ });
  }
  function renderRsvp() {
    var box = $('rv-list'), wrap = $('rv-box');
    if (!box) return;
    box.innerHTML = '';
    wrap.hidden = !(rvData && rvData.items.length);
    if (!rvData) return;
    rvData.items.forEach(function (g) {
      var row = el('div', 'rvg'), head = el('button'), w = el('span');
      head.type = 'button';
      w.appendChild(el('b', '', g.title || g.subject || '-'));
      w.appendChild(el('small', '', ' ' + (g.when ? g.when + ' \u00b7 ' : '') + g.at.slice(0, 10)));
      head.appendChild(w);
      var c = g.counts, cn = el('span', 'cnts');
      [['y', t('rv_yes') + ' ' + c.yes + (c.people ? ' (' + c.people + ')' : '')], ['n', t('rv_no') + ' ' + c.no], ['', t('rv_maybe') + ' ' + c.maybe], ['', t('rv_wait') + ' ' + c.wait]].forEach(function (x) { cn.appendChild(el('span', 'cnt ' + x[0], x[1])); });
      head.appendChild(cn);
      head.addEventListener('click', function () { rvOpen[g.batch] = !rvOpen[g.batch]; renderRsvp(); });
      row.appendChild(head);
      if (rvOpen[g.batch]) {
        var ul = el('ul');
        g.items.forEach(function (x) {
          var li = el('li'); li.appendChild(el('span', '', (x.name || x.email) + (x.name ? ' \u00b7 ' + x.email : '')));
          li.appendChild(el('b', '', t(RV_L[x.status] || 'rv_wait') + (x.count ? ' (' + x.count + ')' : '')));
          if (x.note) li.appendChild(el('small', '', x.note));
          ul.appendChild(li);
        });
        row.appendChild(ul);
      }
      box.appendChild(row);
    });
  }

  // ----- surat terjadwal -----
  var sQ = null;
  function schedOn() { return $('s-sched') && $('s-sched').checked; }
  function sendLabel() { return t(schedOn() ? 's_schedule' : 's_send'); }
  function loadQueue() {
    api('suratQueueList', {})
      .then(function (d) { sQ = d; renderQueue(); })
      .catch(function () { /* daftar antrean opsional */ });
  }
  function renderQueue() {
    var box = $('sq-list'), wrap = $('sq-box');
    if (!box) return;
    box.innerHTML = '';
    wrap.hidden = !(sQ && sQ.items.length);
    if (!sQ) return;
    sQ.items.forEach(function (x) {
      var row = el('div', 'sqrow' + (x.status === 'Gagal' ? ' bad' : '')), w = el('div', 'w');
      w.appendChild(el('b', '', x.subject || '-'));
      var when = x.at.slice(0, 10) + ' ' + x.at.slice(11, 16);
      w.appendChild(el('small', '', t('to_') + ' ' + x.to + ' · ' + (x.status === 'Menunggu' ? t('sq_at', { at: when }) : x.status === 'Mengirim' ? t('sq_sending') : t('sq_failed') + ': ' + x.result)));
      row.appendChild(w);
      if (x.status !== 'Mengirim') {
        var b = el('button', 'btn ghost sm', t(x.status === 'Gagal' ? 'sq_dismiss' : 'sq_cancel')); b.type = 'button';
        b.addEventListener('click', function () {
          b.disabled = true;
          api('suratQueueCancel', { id: x.id }).then(function (d) { sQ = d; renderQueue(); })
            .catch(function (e) { b.disabled = false; say('sh-msg', errText(e), 'err'); });
        });
        row.appendChild(b);
      }
      box.appendChild(row);
    });
  }
  function onSchedToggle() {
    var on = schedOn();
    $('s-sched-box').hidden = !on;
    if (on) {
      var w = wibNow(), tm = new Date(w.getTime() + 86400000);
      if (!$('s-sd').value) $('s-sd').value = isoOf(tm.getFullYear(), tm.getMonth() + 1, tm.getDate());
      if (!$('s-st').value) $('s-st').value = '09:00';
    }
    disarm();
  }

  // ---------- kalender ----------
  var CAL_VIEWS = ['list', 'day', '3day', 'week', 'month'];
  var calMode = 'week', calAnchor = '', calData = null, calSeq = 0, clashTimer = null, clashSeq = 0;

  function isNarrow() { return window.innerWidth < 700; }
  function pad2(n) { return ('0' + n).slice(-2); }
  function isoOf(y, m, d) { return y + '-' + pad2(m) + '-' + pad2(d); }
  function parseIso(iso) { var p = iso.split('-'); return { y: +p[0], m: +p[1], d: +p[2] }; }
  function isoAdd(iso, n) { var p = parseIso(iso), d = new Date(Date.UTC(p.y, p.m - 1, p.d + n)); return isoOf(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()); }
  function wdOf(iso) { var p = parseIso(iso); return new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay(); }
  function todayIso() { var w = wibNow(); return isoOf(w.getFullYear(), w.getMonth() + 1, w.getDate()); }
  function mondayOf(iso) { return isoAdd(iso, -((wdOf(iso) + 6) % 7)); }
  function toM(hhmm) { var m = /^(\d{1,2}):(\d{2})/.exec(hhmm || ''); return m ? (+m[1]) * 60 + (+m[2]) : null; }

  function calRange() {
    var a = calAnchor;
    if (calMode === 'day') return [a, a];
    if (calMode === '3day') return [a, isoAdd(a, 2)];
    if (calMode === 'week') { var m = mondayOf(a); return [m, isoAdd(m, 6)]; }
    var p = parseIso(a), g = mondayOf(isoOf(p.y, p.m, 1));
    return [g, isoAdd(g, 41)];
  }
  function calStep(dir) {
    if (calMode === 'day') return isoAdd(calAnchor, dir);
    if (calMode === '3day') return isoAdd(calAnchor, 3 * dir);
    if (calMode === 'week') return isoAdd(calAnchor, 7 * dir);
    var p = parseIso(calAnchor), d = new Date(Date.UTC(p.y, p.m - 1 + dir, 1));
    return isoOf(d.getUTCFullYear(), d.getUTCMonth() + 1, 1);
  }
  function calLabel() {
    var L = state.lang, mon = MONTHS[L];
    if (calMode === 'month') { var p = parseIso(calAnchor); return mon[p.m - 1] + ' ' + p.y; }
    if (calMode === 'day') return dayLabel(calAnchor.replace(/-/g, ''));
    var r = calRange(), a = parseIso(r[0]), b = parseIso(r[1]);
    if (a.m === b.m && a.y === b.y) return a.d + ' – ' + b.d + ' ' + mon[a.m - 1] + ' ' + a.y;
    return a.d + ' ' + mon[a.m - 1].slice(0, 3) + (a.y !== b.y ? ' ' + a.y : '') + ' – ' + b.d + ' ' + mon[b.m - 1].slice(0, 3) + ' ' + b.y;
  }

  function setViewUi() {
    document.querySelectorAll('.vb').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-view') === calMode); });
    $('j-listview').hidden = calMode !== 'list';
    $('j-calview').hidden = calMode === 'list';
  }
  function setView(v) {
    calMode = CAL_VIEWS.indexOf(v) >= 0 ? v : 'week';
    lsSet('ottley.view', calMode);
    setViewUi();
    reloadJadwalView();
  }
  function reloadJadwalView(force) { if (calMode === 'list') loadJadwal(); else loadCal(force); }

  var calCache = {};
  function calKey(r) { return r[0] + '|' + r[1]; }
  function calFetch(r) {
    var k = calKey(r), c = calCache[k];
    if (c && c.data) return Promise.resolve(c.data);
    if (c && c.p) return c.p;
    var p = api('jadwalRange', { from: r[0], to: r[1] }).then(function (d) { calCache[k] = { data: d }; return d; })
      .catch(function (e) { delete calCache[k]; throw e; });
    calCache[k] = { p: p };
    return p;
  }
  function calPrefetch() {
    var keep = calAnchor, out = [];
    [-1, 1].forEach(function (dir) {
      var save = calAnchor; calAnchor = calStep(dir); var r = calRange(); calAnchor = save;
      out.push(r);
    });
    out.forEach(function (r) { if (!calCache[calKey(r)]) calFetch(r).catch(function () { /* diam-diam */ }); });
    calAnchor = keep;
  }
  function calBusy(on) {
    var b = $('cal'); if (!b) return;
    b.classList.toggle('busy', on);
    $('cal-label').classList.toggle('busy', on);
    if (on) say('j-msg', t('loading')); else if ($('j-msg').textContent === t('loading')) say('j-msg', '');
  }
  function loadCal(force) {
    if (!calAnchor) calAnchor = todayIso();
    if (force) calCache = {};
    var r = calRange(), seq = ++calSeq, c = calCache[calKey(r)];
    $('cal-label').textContent = calLabel();
    if (c && c.data) { calData = c.data; calBusy(false); renderCal(); calPrefetch(); return; }
    calBusy(true);
    calFetch(r)
      .then(function (d) {
        if (seq !== calSeq) return;
        calData = d; calBusy(false); renderCal(); calPrefetch();
      })
      .catch(function (e) { if (seq !== calSeq) return; calBusy(false); if (e && e.code === 'unauthorized') logout(t('err_unauthorized')); else say('j-msg', errText(e), 'err'); });
  }

  function spanOf(it) {
    var s = toM(it.start), e = it.end ? toM(it.end) : null;
    if (e == null || e <= s) e = s + 60;
    return [s, Math.min(e, 1440)];
  }

  // Susun acara yang berimpit: tiap kelompok dibagi kolom berdampingan; tandai yang bentrok
  function layoutDay(list) {
    list.sort(function (a, b) { return a._s - b._s || a._e - b._e; });
    var clusters = [], cur = [], end = 0;
    list.forEach(function (it) {
      if (cur.length && it._s >= end) { clusters.push(cur); cur = []; end = 0; }
      cur.push(it); end = Math.max(end, it._e);
    });
    if (cur.length) clusters.push(cur);
    clusters.forEach(function (cl) {
      var cols = [];
      cl.forEach(function (it) {
        var placed = false;
        for (var i = 0; i < cols.length; i++) { if (cols[i] <= it._s) { cols[i] = it._e; it._c = i; placed = true; break; } }
        if (!placed) { it._c = cols.length; cols.push(it._e); }
      });
      cl.forEach(function (it) {
        it._n = cols.length;
        it._clash = cl.some(function (o) { return o !== it && o._s < it._e && it._s < o._e; });
      });
    });
  }

  function evText(it) { return (it.allDay ? '' : it.start + ' ') + it.title; }
  function chipBtn(it) {
    var b = el('button', 'cal-chip' + (it.status === 'Draf' ? ' draft' : '') + (it._clash ? ' clash' : ''), evText(it));
    b.type = 'button'; b.title = it.title;
    b.addEventListener('click', function (e) { e.stopPropagation(); openDetail(it); });
    return b;
  }
  function shortDay(wd) { return DAYS[state.lang][wd].slice(0, 3); }

  function renderCal() {
    var box = $('cal');
    if (!box) return;
    box.innerHTML = '';
    if (calMode === 'list') return;
    $('cal-label').textContent = calLabel();
    $('cal-prev').setAttribute('aria-label', t('cal_prev')); $('cal-next').setAttribute('aria-label', t('cal_next'));
    if (!calData) return;
    if (calMode === 'month') renderMonth(box); else renderGrid(box);
  }

  function groupByDay() {
    var by = {};
    calData.items.forEach(function (it) { (by[it.date] = by[it.date] || []).push(it); });
    return by;
  }

  function renderGrid(box) {
    var r = calRange(), n = calMode === 'day' ? 1 : calMode === '3day' ? 3 : 7;
    var days = []; for (var i = 0; i < n; i++) days.push(isoAdd(r[0], i));
    var by = groupByDay(), today = todayIso();
    var minH = 7, maxH = 21, anyAllDay = false, timed = {};
    days.forEach(function (d) {
      timed[d] = [];
      (by[d] || []).forEach(function (it) {
        if (it.allDay) { anyAllDay = true; return; }
        var sp = spanOf(it); it._s = sp[0]; it._e = sp[1]; it._clash = false;
        timed[d].push(it);
        minH = Math.min(minH, Math.floor(sp[0] / 60)); maxH = Math.max(maxH, Math.ceil(sp[1] / 60));
      });
      layoutDay(timed[d]);
    });
    var PX = isNarrow() ? 46 : 54, H = (maxH - minH) * PX;
    var wrap = el('div', 'cal-wrap'), grid = el('div', 'cal-grid' + (n > 3 && isNarrow() ? ' scroll' : ''));
    grid.style.setProperty('--n', n);

    var head = el('div', 'cal-row');
    head.appendChild(el('div', 'cal-corner', ''));
    days.forEach(function (d) {
      var b = el('button', 'cal-dh' + (d === today ? ' today' : '')); b.type = 'button';
      b.appendChild(el('span', 'dw', shortDay(wdOf(d)))); b.appendChild(el('span', 'dn', String(parseIso(d).d)));
      b.addEventListener('click', function () { if (calMode !== 'day') { calAnchor = d; setView('day'); } });
      head.appendChild(b);
    });
    grid.appendChild(head);

    if (anyAllDay) {
      var ad = el('div', 'cal-row');
      ad.appendChild(el('div', 'cal-corner', t('allday')));
      days.forEach(function (d) {
        var cell = el('div', 'cal-ad');
        (by[d] || []).filter(function (it) { return it.allDay; }).forEach(function (it) { cell.appendChild(chipBtn(it)); });
        ad.appendChild(cell);
      });
      grid.appendChild(ad);
    }

    var body = el('div', 'cal-row');
    var tc = el('div', 'cal-tcol'); tc.style.height = H + 'px';
    for (var h = minH; h < maxH; h++) { var l = el('span', 'hl', pad2(h) + ':00'); l.style.top = ((h - minH) * PX + (h === minH ? 8 : 0)) + 'px'; tc.appendChild(l); }
    body.appendChild(tc);
    var nowM = (function () { var w = wibNow(); return w.getHours() * 60 + w.getMinutes(); })();
    days.forEach(function (d) {
      var col = el('div', 'cal-col'); col.style.height = H + 'px'; col.style.backgroundSize = '100% ' + PX + 'px';
      col.addEventListener('click', function (e) {
        if (e.target !== col) return;
        var m = minH * 60 + Math.floor((e.offsetY / PX) * 2) * 30;
        ensureJData(function () { openForm(null, { date: d, start: pad2(Math.floor(m / 60)) + ':' + pad2(m % 60) }); });
      });
      timed[d].forEach(function (it) {
        var b = el('button', 'cal-ev' + (it.series ? (it.kind === 'Make-up' ? ' makeup' : it.kind === 'Kelas' ? ' kelas' : it.kind === 'Meeting' ? ' meet' : (it.kind === 'Multi' || it.kind === 'Rutinitas') ? ' multi' : ' amb') : '') + (it.status === 'Draf' ? ' draft' : '') + (it._clash ? ' clash' : '')); b.type = 'button';
        b.appendChild(el('b', '', it.start + (it.end ? '–' + it.end : '')));
        b.appendChild(document.createTextNode(it.title));
        b.title = it.title + (it._clash ? ' (' + t('f_clash', { x: '' }).replace(/:\s*$/, '') + ')' : '');
        b.style.top = ((it._s - minH * 60) / 60 * PX) + 'px';
        b.style.height = Math.max(22, (it._e - it._s) / 60 * PX - 2) + 'px';
        b.style.left = 'calc(' + (it._c / it._n * 100) + '% + 1px)';
        b.style.width = 'calc(' + (100 / it._n) + '% - 3px)';
        b.addEventListener('click', function (e) { e.stopPropagation(); openDetail(it); });
        col.appendChild(b);
      });
      if (d === today && nowM >= minH * 60 && nowM <= maxH * 60) { var nl = el('div', 'cal-now'); nl.style.top = ((nowM - minH * 60) / 60 * PX) + 'px'; col.appendChild(nl); }
      body.appendChild(col);
    });
    grid.appendChild(body);
    wrap.appendChild(grid); box.appendChild(wrap);
    if (!calData.items.length) box.appendChild(el('p', 'tiny', t('cal_empty_hint')));
  }

  function renderMonth(box) {
    var r = calRange(), cur = parseIso(calAnchor), by = groupByDay(), today = todayIso();
    var m = el('div', 'cal-month'), hd = el('div', 'cal-mh');
    [1, 2, 3, 4, 5, 6, 0].forEach(function (w) { hd.appendChild(el('div', '', shortDay(w))); });
    m.appendChild(hd);
    for (var wk = 0; wk < 6; wk++) {
      var row = el('div', 'cal-mrow');
      for (var k = 0; k < 7; k++) {
        (function (d) {
          var p = parseIso(d), list = (by[d] || []).slice();
          var tm = list.filter(function (it) { return !it.allDay; });
          tm.forEach(function (it) { var sp = spanOf(it); it._s = sp[0]; it._e = sp[1]; it._clash = false; });
          layoutDay(tm);
          var cell = el('div', 'cal-mc' + (p.m !== cur.m ? ' other' : '') + (d === today ? ' today' : ''));
          var nb = el('button', 'mn', String(p.d)); nb.type = 'button';
          cell.appendChild(nb);
          cell.addEventListener('click', function () { calAnchor = d; setView('day'); });
          var max = isNarrow() ? 2 : 3;
          list.slice(0, max).forEach(function (it) { cell.appendChild(chipBtn(it)); });
          if (list.length > max) { var mb = el('span', 'cal-more', t('cal_more', { n: list.length - max })); cell.appendChild(mb); }
          row.appendChild(cell);
        })(isoAdd(r[0], wk * 7 + k));
      }
      m.appendChild(row);
    }
    box.appendChild(m);
  }

  // ---------- cek bentrok saat mengisi form ----------
  function schedClash() { clearTimeout(clashTimer); clashTimer = setTimeout(doClash, 400); }
  function doClash() {
    var d = $('f-date').value, s = $('f-start').value, e = $('f-end').value;
    if (!d || !s || !formState) { say('f-clash', ''); return; }
    var seq = ++clashSeq;
    api('jadwalCheck', { date: d, start: s, end: e, id: formState.id || '' })
      .then(function (r) {
        if (seq !== clashSeq) return;
        if (!r.conflicts.length) { say('f-clash', ''); return; }
        say('f-clash', t('f_clash', { x: r.conflicts.map(function (c) { return c.title + ' (' + c.start + (c.end ? '–' + c.end : '') + ')'; }).join('; ') }), 'warn');
      })
      .catch(function () { /* peringatan saja, abaikan */ });
  }

  // ---------- form jadwal ----------
  // Saat menyimpan/mengirim: semua bagian jadi abu-abu dan tidak bisa disentuh, supaya tidak ada klik atau edit di tengah loading
  function lockUi(root, on, keepSel) {
    if (!root) return;
    Array.prototype.forEach.call(root.children, function (c) {
      if (keepSel && c.matches(keepSel)) return;
      c.inert = !!on;
      c.classList.toggle('locked', !!on);
    });
  }
  function lockBox(box, on) { if (!box) return; box.inert = !!on; box.classList.toggle('locked', !!on); }

  function newKey() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 10); }

  // QUICK-BEGIN
  var Q_MONTHS = { jan: 1, januari: 1, january: 1, feb: 2, februari: 2, february: 2, mar: 3, maret: 3, march: 3, apr: 4, april: 4, mei: 5, may: 5, jun: 6, juni: 6, june: 6, jul: 7, juli: 7, july: 7, agu: 8, agt: 8, agustus: 8, aug: 8, august: 8, sep: 9, sept: 9, september: 9, okt: 10, oktober: 10, oct: 10, october: 10, nov: 11, november: 11, des: 12, desember: 12, dec: 12, december: 12 };
  var Q_DAYS = { minggu: 0, ahad: 0, sunday: 0, sun: 0, senin: 1, monday: 1, mon: 1, selasa: 2, tuesday: 2, tue: 2, rabu: 3, wednesday: 3, wed: 3, kamis: 4, thursday: 4, thu: 4, jumat: 5, "jum'at": 5, jumaat: 5, friday: 5, fri: 5, sabtu: 6, saturday: 6, sat: 6 };
  function qp2(n) { return ('0' + n).slice(-2); }
  function qIso(d) { return d.getUTCFullYear() + '-' + qp2(d.getUTCMonth() + 1) + '-' + qp2(d.getUTCDate()); }
  function qDate(iso) { var p = iso.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); }
  function qAdd(iso, n) { var d = qDate(iso); d.setUTCDate(d.getUTCDate() + n); return qIso(d); }
  function qValid(y, m, d) { var x = new Date(Date.UTC(y, m - 1, d)); return x.getUTCFullYear() === y && x.getUTCMonth() === m - 1 && x.getUTCDate() === d; }
  function qHour(h, period) {
    if (period === 'pm' || period === 'sore' || period === 'malam') { if (h < 12) h += 12; if (period === 'malam' && h === 12) h = 24; }
    else if (period === 'siang') { if (h < 11) h += 12; }
    else if (period === 'am' || period === 'pagi') { if (h === 12) h = 0; }
    else if (!period && h >= 1 && h <= 6) h += 12; // "jam 3" tanpa keterangan = 15:00
    return h;
  }
  function qClock(h, m) { return h > 23 || m > 59 ? '' : qp2(h) + ':' + qp2(m); }
  // Membaca kalimat bebas (ID/EN) menjadi {title, date, start, end, location, hasDate, hasTime}
  function parseQuick(text, today) {
    var s = ' ' + String(text || '').replace(/\s+/g, ' ').trim() + ' ', low = s.toLowerCase(), out = { title: '', date: '', start: '', end: '', location: '', hasDate: false, hasTime: false };
    var ty = +today.slice(0, 4), tm = +today.slice(5, 7), td = +today.slice(8, 10);
    function cut(re, fn) {
      var m = re.exec(low);
      if (!m) return false;
      if (fn(m) === false) return false;
      s = s.slice(0, m.index) + ' ' + s.slice(m.index + m[0].length); low = low.slice(0, m.index) + ' ' + low.slice(m.index + m[0].length);
      return true;
    }
    // ---- tanggal ----
    var done = cut(/\b(\d{4})-(\d{1,2})-(\d{1,2})\b/, function (m) { if (!qValid(+m[1], +m[2], +m[3])) return false; out.date = m[1] + '-' + qp2(+m[2]) + '-' + qp2(+m[3]); });
    if (!done) done = cut(/\b(hari ini|today)\b/, function () { out.date = today; });
    if (!done) done = cut(/\b(lusa|day after tomorrow)\b/, function () { out.date = qAdd(today, 2); });
    if (!done) done = cut(/\b(besok|tomorrow)\b/, function () { out.date = qAdd(today, 1); });
    if (!done) done = cut(/\b(\d{1,2})\s+(januari|january|jan|februari|february|feb|maret|march|mar|april|apr|mei|may|juni|june|jun|juli|july|jul|agustus|august|agu|agt|aug|september|sept|sep|oktober|october|okt|oct|desember|december|des|dec|november|nov)\b(?:\s+(\d{4}))?/, function (m) {
      var mo = Q_MONTHS[m[2]], d = +m[1], y = m[3] ? +m[3] : ty;
      if (!qValid(y, mo, d)) return false;
      if (!m[3] && qIso(new Date(Date.UTC(y, mo - 1, d))) < today) y++;
      out.date = y + '-' + qp2(mo) + '-' + qp2(d);
    });
    if (!done) done = cut(/\b(\d{1,2})[\/](\d{1,2})(?:[\/](\d{4}))?\b/, function (m) {
      var d = +m[1], mo = +m[2], y = m[3] ? +m[3] : ty;
      if (!qValid(y, mo, d)) return false;
      if (!m[3] && qIso(new Date(Date.UTC(y, mo - 1, d))) < today) y++;
      out.date = y + '-' + qp2(mo) + '-' + qp2(d);
    });
    if (!done) done = cut(/\b(?:tanggal|tgl\.?)\s*(\d{1,2})\b/, function (m) {
      var d = +m[1], y = ty, mo = tm;
      if (d < td) { mo++; if (mo > 12) { mo = 1; y++; } }
      if (!qValid(y, mo, d)) return false;
      out.date = y + '-' + qp2(mo) + '-' + qp2(d);
    });
    if (!done) done = cut(/\b(?:(next|depan)\s+)?(senin|selasa|rabu|kamis|jum'at|jumaat|jumat|sabtu|minggu|ahad|monday|tuesday|wednesday|thursday|friday|saturday|sunday)(?:\s+(depan|ini|lalu))?\b/, function (m) {
      var wd = Q_DAYS[m[2]], cur = qDate(today).getUTCDay(), diff = (wd - cur + 7) % 7;
      if (m[1] === 'next' || m[3] === 'depan') { var toMon = (8 - cur) % 7 || 7; diff = toMon + ((wd + 6) % 7); }
      else if (diff === 0) diff = 7;
      out.date = qAdd(today, diff);
    });
    if (out.date) cut(/\b(senin|selasa|rabu|kamis|jum'at|jumaat|jumat|sabtu|minggu|ahad|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b,?/, function () { /* nama hari ikut tanggal, bukan judul */ });
    out.hasDate = !!out.date;
    // ---- jam ----
    var P = '(pagi|siang|sore|malam|am|pm|a\\.m\\.|p\\.m\\.)';
    var T = '(\\d{1,2})(?:[.:](\\d{2}))?';
    function per(x) { return x ? x.replace(/\./g, '') : ''; }
    var got = cut(new RegExp('\\b(?:jam|pukul|at|from|dari|@)\\s*' + T + '\\s*' + P + '?\\s*(?:-|–|sampai|sd|s\\/d|hingga|to|until)\\s*(?:(?:jam|pukul)\\s*)?' + T + '\\s*' + P + '?', 'i'), function (m) {
      var p2 = per(m[6]), p1 = per(m[3]) || p2, h1 = qHour(+m[1], p1), h2 = qHour(+m[4], p2 || p1);
      if (h2 <= h1 && !p2 && h2 < 12) h2 += 12;
      var a = qClock(h1, m[2] ? +m[2] : 0), b = qClock(h2, m[5] ? +m[5] : 0);
      if (!a || !b) return false;
      out.start = a; out.end = b;
    });
    if (!got) got = cut(new RegExp('\\b(\\d{1,2})[.:](\\d{2})\\s*(?:-|–|sampai|sd|s\\/d|hingga|to|until)\\s*(\\d{1,2})[.:](\\d{2})\\b'), function (m) {
      var a = qClock(+m[1], +m[2]), b = qClock(+m[3], +m[4]);
      if (!a || !b) return false;
      out.start = a; out.end = b;
    });
    if (!got) got = cut(new RegExp('\\b(?:jam|pukul|at|@)\\s*' + T + '\\s*' + P + '?', 'i'), function (m) {
      var a = qClock(qHour(+m[1], per(m[3])), m[2] ? +m[2] : 0);
      if (!a) return false;
      out.start = a;
    });
    if (!got) got = cut(/\b(\d{1,2}):(\d{2})\b/, function (m) { var a = qClock(+m[1], +m[2]); if (!a) return false; out.start = a; });
    if (!got) got = cut(/\b(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b/, function (m) { var a = qClock(qHour(+m[1], m[3]), m[2] ? +m[2] : 0); if (!a) return false; out.start = a; });
    out.hasTime = !!out.start;
    // ---- durasi ----
    if (out.start && !out.end) {
      var mins = 0;
      cut(/\b(?:selama|for)?\s*(\d+(?:[.,]5)?)\s*(jam|hours?|hrs?|menit|minutes?|mins?)\b/, function (m) {
        var n = parseFloat(m[1].replace(',', '.')); mins = /^(jam|h)/.test(m[2]) ? Math.round(n * 60) : Math.round(n);
      });
      var sp = out.start.split(':'), tot = +sp[0] * 60 + +sp[1] + (mins || 60);
      out.end = tot >= 24 * 60 ? '23:59' : qp2(Math.floor(tot / 60)) + ':' + qp2(tot % 60);
    }
    // ---- lokasi ----
    var lm = /\s(?:di|at|@)\s+([^]+?)\s*$/i.exec(s);
    if (lm) { out.location = lm[1].replace(/[.,;]+$/, '').trim(); s = s.slice(0, lm.index) + ' '; }
    // ---- judul ----
    var title = s.replace(/^\s*(?:tolong\s+)?(?:(?:jadwalkan|jadwal|tambahkan|tambah|buatkan|buat|ingatkan(?:\s+(?:gw|saya|aku))?|schedule|add|remind me to|set up|set)\s+)+/i, ' ')
      .replace(/\b(pada|on|pukul|jam|pada hari)\b\s*$/i, ' ').replace(/\s+(pada|on|untuk|for|hari|pukul|jam)\s*$/i, ' ').replace(/[\s,.\-–]+$/, '').replace(/^[\s,.\-–]+/, '').replace(/\s+/g, ' ').trim();
    out.title = title ? title.charAt(0).toUpperCase() + title.slice(1) : '';
    return out;
  }

  // Membaca teks undangan (WhatsApp/email, bisa satu baris hasil paste) bergaya "Acara: ... Hari/Tanggal: ... Waktu: ... Tempat: ..."
  var INV_L = { title: 'acara|agenda|perihal|hal|kegiatan|topik|judul|event|subject|topic', when: 'hari\\s*/\\s*tanggal|hari\\s*,\\s*tanggal|tanggal|hari|waktu|jam|pukul|date|time|when', where: 'tempat|lokasi|venue|location|place|alamat|where', school: 'nama\\s+sekolah|sekolah|instansi|institusi|school', city: 'kota|kabupaten|city', assign: 'ditugaskan\\s+oleh|penugasan|ditugaskan|assigned\\s+by' };
  var INV_STRONG = 'acara|perihal|kegiatan|tempat|lokasi|waktu|pukul|hari\\s*/\\s*tanggal|tanggal|hari|nama\\s+sekolah|sekolah|kota|ditugaskan\\s+oleh';
  function parseInvite(text, today) {
    var raw = String(text || '').replace(/\r/g, '\n').trim();
    var out = { title: '', date: '', start: '', end: '', location: '', maps: '', notes: '', school: '', city: '', assign: '', hasDate: false, hasTime: false, labels: 0, isInvite: false };
    if (!raw) return out;
    var all = [INV_L.title, INV_L.when, INV_L.where, INV_L.school, INV_L.city, INV_L.assign].join('|');
    function kindOf(w) {
      w = w.toLowerCase().replace(/\s*\/\s*/g, '/').replace(/\s+/g, ' ');
      var ks = ['title', 'where', 'school', 'city', 'assign'];
      for (var i = 0; i < ks.length; i++) if (new RegExp('^(' + INV_L[ks[i]] + ')$', 'i').test(w)) return ks[i];
      return 'when';
    }
    function scan(pattern, colon) {
      var re = new RegExp('(^|[\\n\\s,;])(' + pattern + ')' + (colon ? '\\s*:\\s*' : '\\s*:?\\s+(?=\\S)'), 'gi'), found = [], m;
      while ((m = re.exec(raw))) found.push({ kind: kindOf(m[2]), s: m.index + m[1].length, e: m.index + m[0].length });
      return found;
    }
    var marks = scan(all, true);
    if (marks.length < 2) { var weak = scan(INV_STRONG, false); if (weak.length >= 2) marks = weak; }
    var vals = { title: [], when: [], where: [], school: [], city: [], assign: [] }, head = marks.length ? raw.slice(0, marks[0].s) : raw;
    marks.forEach(function (k, i) { vals[k.kind].push(raw.slice(k.e, i + 1 < marks.length ? marks[i + 1].s : raw.length).replace(/\s+/g, ' ').trim().replace(/[,;]+$/, '')); });
    out.labels = marks.length;
    var links = raw.match(/https?:\/\/[^\s<>"')]+/gi) || [], meet = '';
    links.forEach(function (u) { if (/maps\.|goo\.gl\/maps|g\.co\/kgs|maps\.app\.goo\.gl/i.test(u)) { if (!out.maps) out.maps = u.replace(/[.,;]+$/, ''); } else if (/zoom\.|meet\.google|teams\.|webex|whereby|bit\.ly|tinyurl/i.test(u)) { if (!meet) meet = u.replace(/[.,;]+$/, ''); } });
    var dt = (vals.when.length ? vals.when.join(' ') : head).replace(/https?:\/\/[^\s]+/gi, ' ')
      .replace(/\b(wib|wita|wit)\b/gi, ' ').replace(/\bs\.?\s?d\.?(?=\s)/gi, ' sampai ').replace(/[-–]\s*(selesai|finish|end)\b/gi, ' ')
      .replace(/(?<![\d.])(\d{1,2})\.(\d{2})(?![\d.]\d)(?=\s|$|-|–|,)/g, '$1:$2');
    var q = parseQuick(dt, today);
    out.date = q.date; out.start = q.start; out.end = q.end; out.hasDate = q.hasDate; out.hasTime = q.hasTime;
    var title = vals.title[0] || '';
    if (!title) {
      var lines = head.split('\n').map(function (x) { return x.trim(); }).filter(Boolean).filter(function (x) { return !/^(assalamu|salam|selamat|yth|kepada|dengan hormat|halo|hai|hi |dear|bapak|ibu|mohon)/i.test(x) && !/^https?:/i.test(x); });
      title = lines[0] || '';
      if (!marks.length) title = (q.title || '').trim();
    }
    title = title.replace(/\s+/g, ' ').replace(/^["“]|["”]$/g, '').slice(0, 120).trim();
    out.title = title ? title.charAt(0).toUpperCase() + title.slice(1) : '';
    out.school = vals.school[0] || ''; out.city = vals.city[0] || ''; out.assign = vals.assign[0] || '';
    out.location = (vals.where[0] || '').replace(/https?:\/\/[^\s]+/gi, ' ').replace(/\b(link|tautan|url|zoom|meeting id|maps)\s*:?\s*$/i, ' ').replace(/\s+/g, ' ').replace(/[\s,;:\-–]+$/, '').trim().slice(0, 200);
    if (!out.location && meet) out.location = 'Online';
    var n = [];
    if (meet) n.push('Link: ' + meet);
    n.push('Dari undangan:\n' + raw.replace(/\n{3,}/g, '\n\n').slice(0, 800));
    out.notes = n.join('\n');
    out.isInvite = marks.length >= 2 || (marks.length >= 1 && out.hasDate && out.hasTime && raw.length > 60);
    return out;
  }

  // Undangan/kalimat kegiatan Ambassador (sekolah, kota, tipe kegiatan, penugas)
  var AMB_RE = /\b(ambass\w*|ambasador|edufair|open house|photoshoot|terima tamu|kunjungan sekolah|presentasi sekolah|sosialisasi sekolah)\b|\b(sma|smk|sman|smkn|smas|smks|man|mas|smp)\s+\S/i;
  function parseAmb(text, today) {
    var inv = parseInvite(text, today), q = inv.isInvite ? inv : parseQuick(String(text || ''), today), raw = String(text || '');
    var school = inv.school;
    if (!school) {
      var m = /\b((?:sma|smk|sman|smkn|smas|smks|man|mas|smp|smpn|sd|sdn)\s+(?:negeri\s+|swasta\s+)?[A-Za-z0-9.]+(?:\s+(?!jam\b|pukul\b|di\b|tanggal\b|pada\b|untuk\b|dengan\b|hari\b|besok\b|lusa\b|senin\b|selasa\b|rabu\b|kamis\b|jumat\b|sabtu\b|minggu\b)[A-Z0-9][A-Za-z0-9.]*){0,3})/i.exec(raw);
      if (m) school = m[1].replace(/[.,;]+$/, '').trim();
    }
    var purpose = /edufair/i.test(raw) && /presentasi/i.test(raw) ? 'Edufair & Presentasi' : /edufair/i.test(raw) ? 'Edufair' : /presentasi/i.test(raw) ? 'Presentasi' : /open house/i.test(raw) ? 'Open House' : /terima tamu|tamu/i.test(raw) ? 'Terima tamu' : /photoshoot|foto/i.test(raw) ? 'Photoshoot' : '';
    var city = inv.city;
    if (!city && school) { var cm = /\b(?:di|kota)\s+([A-Z][A-Za-z]+(?:\s+[A-Z][A-Za-z]+)?)/.exec(raw); if (cm) city = cm[1]; }
    return { school: school, city: city, assign: inv.assign, purpose: purpose, date: q.date, start: q.start, end: q.end, maps: inv.maps || '', notes: inv.notes || '', hasDate: !!q.date, hasTime: !!q.start };
  }
  // QUICK-END

  // ---------- pola: beberapa hari / berulang ----------
  var fPat = 'one', fDays = [], fSeriesAll = false;
  function syncDays() {
    var rows = $('f-days').querySelectorAll('.dayrow');
    if (!rows.length) return;
    fDays = [].map.call(rows, function (r) {
      return { date: r.querySelector('.dd').value, start: r.querySelector('.ds').value, end: r.querySelector('.de').value, location: r.querySelector('.dl').value };
    });
  }
  function renderDays() {
    var box = $('f-days'); box.innerHTML = '';
    fDays.forEach(function (d, i) {
      var r = el('div', 'dayrow');
      var di = el('input', 'dd'); di.type = 'date'; di.value = d.date || ''; di.setAttribute('aria-label', t('f_date'));
      var si = el('input', 'ds'); si.type = 'time'; si.value = d.start || ''; si.setAttribute('aria-label', t('f_start'));
      var ei = el('input', 'de'); ei.type = 'time'; ei.value = d.end || ''; ei.setAttribute('aria-label', t('f_end'));
      var li = el('input', 'dl'); li.type = 'text'; li.maxLength = 300; li.value = d.location || ''; li.placeholder = t('p_loc_day');
      var x = el('button', 'btn ghost sm x', '✕'); x.type = 'button'; x.setAttribute('aria-label', t('p_rm'));
      x.addEventListener('click', function () { syncDays(); fDays.splice(i, 1); renderDays(); });
      [di, si, ei, x, li].forEach(function (n) { r.appendChild(n); });
      box.appendChild(r);
    });
    $('f-mcount').textContent = fDays.length ? t('p_count', { n: fDays.length }) : t('p_count0');
  }
  function applyPat(editing) {
    $('f-patw').hidden = !!editing;
    if (editing) fPat = 'one';
    document.querySelectorAll('.seg-pat .seg-a').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-pat') === fPat); });
    var one = fPat === 'one';
    $('f-single').hidden = !one; $('f-multi').hidden = one; $('f-statw').hidden = !one || fSeriesAll;
    $('f-sernote').hidden = !fSeriesAll;
    if (fSeriesAll) { $('f-sernote').textContent = t('p_edit_all_note', { d: formState && formState.date ? formState.date : '' }); $('f-date').parentNode.hidden = true; $('f-clash').hidden = true; $('jf-title').textContent = t('p_edit_all'); }
    else { $('f-date').parentNode.hidden = false; $('f-clash').hidden = false; }
    $('f-gen').hidden = fPat !== 'repeat';
    if (!one) {
      if (fPat === 'repeat' && !$('g-wd').children.length) {
        [1, 2, 3, 4, 5, 6, 0].forEach(function (w) {
          var lb = el('label', 'chip-c'), cb = document.createElement('input'); cb.type = 'checkbox'; cb.value = String(w);
          lb.appendChild(cb); lb.appendChild(document.createTextNode(DAYS[state.lang][w].slice(0, 3))); $('g-wd').appendChild(lb);
        });
      } else if (fPat === 'repeat') {
        [].forEach.call($('g-wd').children, function (lb) { var w = Number(lb.firstChild.value); lb.lastChild.nodeValue = DAYS[state.lang][w].slice(0, 3); });
      }
      if (!$('g-from').value) $('g-from').value = $('f-date').value || todayIso();
      if (!$('g-to').value) $('g-to').value = isoAdd($('g-from').value, 55);
      if (!fDays.length && fPat === 'multi') {
        var d0 = $('f-date').value || todayIso(), s = $('f-start').value, e = $('f-end').value;
        fDays = [{ date: d0, start: s, end: e, location: '' }, { date: isoAdd(d0, 1), start: s, end: e, location: '' }];
      }
      renderDays();
    }
  }
  function setPat(p) {
    if (fPat !== 'one') syncDays();
    fPat = p;
    if (p === 'multi' && fDays.length < 2) fDays = [];
    if (p === 'repeat') fDays = [];
    applyPat(false);
  }
  function genDays() {
    var wds = [].filter.call($('g-wd').querySelectorAll('input:checked'), function () { return true; }).map(function (c) { return Number(c.value); });
    var from = $('g-from').value, to = $('g-to').value;
    if (!wds.length || !from || !to || to < from) { say('jf-msg', t('p_need1'), 'err'); return; }
    var s = $('g-start').value, e = $('g-end').value, out = [], d = from, guard = 0;
    while (d <= to && out.length < 60 && guard++ < 400) {
      if (wds.indexOf(wdOf(d)) >= 0) out.push({ date: d, start: s, end: e, location: '' });
      d = isoAdd(d, 1);
    }
    say('jf-msg', '');
    fDays = out; renderDays();
  }
  function addDay() {
    syncDays();
    var last = fDays[fDays.length - 1] || { date: todayIso(), start: '', end: '' };
    fDays.push({ date: last.date ? isoAdd(last.date, fPat === 'repeat' ? 7 : 1) : '', start: last.start, end: last.end, location: '' });
    if (fDays.length > 60) fDays.length = 60;
    renderDays();
  }
  function submitSeriesAll() {
    var f = readForm();
    if (!f.title) { say('jf-msg', t('v_title'), 'err'); $('f-title').focus(); return; }
    if (f.reminders.length > 5) { say('jf-msg', t('f_rem'), 'err'); return; }
    state.saving = true; $('jf-save').disabled = true; lockUi($('jf'), true, '.msg'); say('jf-msg', t('saving'));
    api('jadwalSeriesUpdate', { id: formState.id, item: { prio: f.prio, title: f.title, start: f.start, end: f.end, location: f.location, maps: f.maps, guests: f.guests, reminders: f.reminders, emailRem: f.emailRem, travel: f.travel, notes: f.notes } })
      .then(function (r) {
        closeForm(); homeStale = true;
        if (tab === 'home') { homeStale = false; refresh(); }
        if (calMode !== 'list') loadCal(true); else reloadJadwalView(true);
        say('j-msg', r.syncError ? t('j_sync_err') + r.syncError : t('p_updated', { n: r.count }), r.syncError ? 'err' : 'ok');
      })
      .catch(function (e) { if (e && e.code === 'unauthorized') { logout(t('err_unauthorized')); return; } say('jf-msg', errText(e), 'err'); })
      .then(function () { state.saving = false; $('jf-save').disabled = false; lockUi($('jf'), false); });
  }
  function submitMulti() {
    syncDays();
    var f = readForm();
    if (!f.title) { say('jf-msg', t('v_title'), 'err'); $('f-title').focus(); return; }
    if (fPat === 'multi' && fDays.length < 2) { say('jf-msg', t('p_need2'), 'err'); return; }
    if (!fDays.length) { say('jf-msg', t('p_need1'), 'err'); return; }
    if (fDays.some(function (d) { return !d.date; })) { say('jf-msg', t('p_nodate'), 'err'); return; }
    var seen = {};
    for (var i = 0; i < fDays.length; i++) { var k = fDays[i].date + ' ' + fDays[i].start; if (seen[k]) { say('jf-msg', t('p_dup'), 'err'); return; } seen[k] = 1; }
    if (f.reminders.length > 5) { say('jf-msg', t('f_rem'), 'err'); return; }
    state.saving = true; $('jf-save').disabled = true; lockUi($('jf'), true, '.msg'); say('jf-msg', t('saving'));
    api('jadwalMulti', {
      key: formState._key,
      base: { prio: f.prio, title: f.title, location: f.location, maps: f.maps, guests: f.guests, reminders: f.reminders, emailRem: f.emailRem, travel: f.travel, notes: f.notes, kind: fPat === 'multi' ? 'Multi' : 'Rutinitas' },
      days: fDays
    }).then(function (r) {
      closeForm(); homeStale = true;
      if (tab === 'home') { homeStale = false; refresh(); }
      if (calMode !== 'list') loadCal(true); else reloadJadwalView(true);
      say('j-msg', r.syncError ? t('j_sync_err') + r.syncError : t('p_saved', { n: r.count }), r.syncError ? 'err' : 'ok');
    }).catch(function (e) {
      if (e && e.code === 'unauthorized') { logout(t('err_unauthorized')); return; }
      say('jf-msg', errText(e), 'err');
    }).then(function () { state.saving = false; $('jf-save').disabled = false; lockUi($('jf'), false); });
  }

  function openForm(it, preset) {
    preset = preset || {};
    formState = it ? JSON.parse(JSON.stringify(it)) : {
      id: '', title: preset.title || '', date: preset.date || (jData ? jData.today : todayIso()), start: preset.start || '', end: preset.end || '', location: preset.location || '', maps: preset.maps || '', notes: preset.notes || '', guests: preset.guests || [],
      reminders: preset.reminders || (jData && jData.defaults ? jData.defaults.slice() : [30]), emailRem: preset.emailRem || [], travel: preset.travel || 0, status: 'Aktif'
    };
    formState._key = newKey();
    fPat = 'one'; fDays = []; fSeriesAll = !!(preset && preset.seriesAll);
    buildForm(formState);
    $('sheet').hidden = false;
    document.body.style.overflow = 'hidden';
    say('jf-msg', '');
    setTimeout(function () { $('f-title').focus(); }, 50);
  }

  function syncScroll() {
    var any = document.querySelector('.sheet:not([hidden])');
    document.body.style.overflow = any ? 'hidden' : '';
  }

  function closeForm() {
    var sh = $('sheet');
    if (sh) sh.hidden = true;
    formState = null;
    clashSeq++; say('f-clash', '');
    syncScroll();
  }

  function buildForm(f) {
    if (!f) return;
    var editing = !!f.id;
    $('jf-title').textContent = editing ? t('j_edit_title') : t('j_new');
    delete $('f-title').dataset.tpl; $('f-title').value = f.title; $('f-date').value = f.date; $('f-start').value = f.start; $('f-end').value = f.end;
    schedClash();
    $('f-loc').value = f.location; $('f-maps').value = f.maps; $('f-notes').value = f.notes; $('f-guests').value = f.guests.join(', ');
    var st = $('f-status'); st.innerHTML = '';
    (editing ? ['Aktif', 'Draf', 'Batal'] : ['Aktif', 'Draf']).forEach(function (v) {
      var o = el('option', '', t('st_' + v)); o.value = v; if (v === f.status) o.selected = true; st.appendChild(o);
    });
    applyPat(editing); fillTrMode();
    prioSeg('f-prio', f.prio || 'Sedang'); $('f-tplw').hidden = editing || fSeriesAll; if (!editing) ensureTpl();
    var box = $('f-rem'); box.innerHTML = '';
    // cadangan kalau daftar jadwal belum termuat: pilihan pengingat tidak boleh kosong
    var mins = ((jData && jData.presets && jData.presets.length) ? jData.presets.map(function (p) { return p.m; }) : [10080, 2880, 1440, 180, 60, 30, 10]);
    f.reminders.forEach(function (m) { if (mins.indexOf(m) < 0) mins.push(m); });
    mins.sort(function (a, b) { return b - a; });
    mins.forEach(function (m) {
      var lb = el('label', 'chip-c');
      var cb = document.createElement('input'); cb.type = 'checkbox'; cb.value = String(m); cb.checked = f.reminders.indexOf(m) >= 0;
      lb.appendChild(cb); lb.appendChild(document.createTextNode(remLabel(m)));
      box.appendChild(lb);
    });
    var eb = $('f-erem'); eb.innerHTML = '';
    var em = [1440, 180, 60, 30, 15];
    (f.emailRem || []).forEach(function (m) { if (em.indexOf(m) < 0) em.push(m); });
    em.sort(function (a, b) { return b - a; }).forEach(function (m) {
      var lb = el('label', 'chip-c');
      var cb = document.createElement('input'); cb.type = 'checkbox'; cb.value = String(m); cb.checked = (f.emailRem || []).indexOf(m) >= 0;
      cb.addEventListener('change', function () { if (eb.querySelectorAll('input:checked').length > 3) { cb.checked = false; say('jf-msg', t('f_erem'), 'err'); } else say('jf-msg', ''); });
      lb.appendChild(cb); lb.appendChild(document.createTextNode(remLabel(m)));
      eb.appendChild(lb);
    });
    var tr = $('f-travel'), tv = Number(f.travel) || 0;
    if (tv && !tr.querySelector('option[value="' + tv + '"]')) { var o = document.createElement('option'); o.value = String(tv); o.textContent = String(tv); tr.appendChild(o); }
    tr.value = String(tv); updOtw(); $('f-trres').hidden = true;
    loadFree();
  }

  var TR_MODES = ['car', 'car_grab', 'motor', 'motor_grab', 'transit', 'walk'];
  function fillTrMode() {
    var sel = $('f-trmode'); if (!sel) return;
    var cur = sel.value; try { cur = cur || localStorage.getItem('ottley.trmode') || ''; } catch (e) { /* abaikan */ }
    sel.innerHTML = '';
    TR_MODES.forEach(function (m) { var o = el('option', '', t('trm_' + m)); o.value = m; sel.appendChild(o); });
    sel.value = TR_MODES.indexOf(cur) >= 0 ? cur : 'car';
  }
  // Rincian transportasi umum: naik apa, di mana, turun di mana + tombol salin ke Catatan
  function trTransitBox(bf) {
    var box = el('div', 'tr-transit'), lines = [];
    bf.transit.forEach(function (x) {
      var l = (x.vehicle || t('trm_transit')) + (x.line ? ' ' + x.line : '') + ': ' + t('trv_board', { a: x.from || '?', at: x.at ? ' (' + x.at + ')' : '' }) + ', ' + t('trv_alight', { b: x.to || '?' }) + (x.stops ? ' · ' + t('trv_stops', { n: x.stops }) : '');
      lines.push(l); box.appendChild(el('p', 'line', l));
    });
    if (bf.leave) box.appendChild(el('p', 'tiny', t('trv_leave_at', { x: bf.leave })));
    var add = el('button', 'btn ghost sm', t('trv_to_notes')); add.type = 'button';
    add.addEventListener('click', function () {
      var n = $('f-notes'), txt = t('trm_transit') + ':\n' + lines.join('\n');
      if (n.value.indexOf(txt) < 0) n.value = (n.value ? n.value + '\n\n' : '') + txt;
      add.disabled = true; add.textContent = t('trv_added');
    });
    box.appendChild(add);
    return box;
  }
  function setTravelVal(n) {
    var tr = $('f-travel'), v = String(n);
    if (!tr.querySelector('option[value="' + v + '"]')) { var o = document.createElement('option'); o.value = v; o.textContent = v; tr.appendChild(o); }
    tr.value = v; updOtw();
  }
  function calcTravel() {
    var res = $('f-trres'), d = $('f-date').value, st = $('f-start').value, loc = $('f-loc').value.trim();
    res.hidden = false; res.innerHTML = '';
    if (!d || !st || !loc) { res.appendChild(el('p', 'tiny', t('trv_need'))); return; }
    var b = $('f-trcalc'); b.disabled = true; res.appendChild(el('p', 'tiny', t('trv_busy')));
    var mode = $('f-trmode').value || 'car';
    try { localStorage.setItem('ottley.trmode', mode); } catch (e) { /* abaikan */ }
    api('jadwalTravel', { date: d, start: st, end: $('f-end').value, id: (formState && formState.id) || '', to: loc, mode: mode }).then(function (r) {
      b.disabled = false; res.innerHTML = '';
      var bf = r.before;
      if (bf) {
        if (bf.needHome) res.appendChild(el('p', 'tiny', t('trv_needhome')));
        else if (bf.error) res.appendChild(el('p', 'msg err', bf.error));
        else {
          var line = bf.source === 'prev' ? t('trv_from_prev', { x: bf.title, l: bf.from, m: bf.minutes, k: bf.km, g: bf.gap }) : t('trv_from_home', { l: bf.from, m: bf.minutes, k: bf.km });
          if (bf.transit && bf.transit.length) res.appendChild(trTransitBox(bf));
          res.appendChild(el('p', 'line', line + (bf.traffic && bf.base && bf.base !== bf.minutes ? ' ' + t('trv_nojam', { b: bf.base }) : '')));
          if (bf.tight) res.appendChild(el('p', 'msg warn', t('trv_tight', { n: bf.minutes + r.buffer, b: r.buffer })));
          if (bf.wait) res.appendChild(el('p', 'tiny', t('trv_wait', { n: bf.wait })));
          if (mode === 'motor' || mode === 'motor_grab') res.appendChild(el('p', 'tiny', t('trv_motor_note')));
          var m5 = Math.ceil(bf.minutes / 5) * 5, use = el('button', 'btn ghost sm', t('trv_use', { m: m5 })); use.type = 'button';
          use.addEventListener('click', function () { setTravelVal(m5); });
          res.appendChild(use);
        }
      }
      if (r.after && !r.after.error) {
        res.appendChild(el('p', 'line', t('trv_after', { x: r.after.title, s: r.after.start, l: r.after.to, m: r.after.minutes, g: r.after.gap })));
        if (r.after.tight) res.appendChild(el('p', 'msg warn', t('trv_after_tight', { n: r.after.minutes + r.buffer, b: r.buffer })));
      }
      res.appendChild(el('p', 'tiny', t(r.traffic && mode !== 'walk' && mode !== 'transit' ? 'trv_note_traffic' : 'trv_note')));
    }).catch(function (e) { b.disabled = false; res.innerHTML = ''; res.appendChild(el('p', 'msg err', errText(e))); });
  }
  // ---------- alarm HP ----------
  function hmAdd(hm, delta) { var p = hm.split(':'), m = ((+p[0] * 60 + +p[1] + delta) % 1440 + 1440) % 1440; return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + m % 60).slice(-2); }
  function icsEscape(s) { return String(s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }
  function icsUtc(iso, hm) {
    var p = iso.split('-'), q = hm.split(':'), d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2], +q[0] - 7, +q[1], 0)); // WIB = UTC+7
    var z = function (n) { return ('0' + n).slice(-2); };
    return d.getUTCFullYear() + z(d.getUTCMonth() + 1) + z(d.getUTCDate()) + 'T' + z(d.getUTCHours()) + z(d.getUTCMinutes()) + '00Z';
  }
  function makeAlarmIcs(it, hm) {
    var end = it.end || hmAdd(it.start, 60);
    var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Ottley Secretariat//ID', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
      'UID:' + it.id + '-alarm@ottley-secretariat', 'DTSTAMP:' + icsUtc(todayIso(), '12:00'),
      'DTSTART:' + icsUtc(it.date, it.start), 'DTEND:' + icsUtc(it.date, end > it.start ? end : hmAdd(it.start, 60)),
      'SUMMARY:' + icsEscape(it.title), 'LOCATION:' + icsEscape(it.location || ''),
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEscape(it.title), 'TRIGGER;VALUE=DATE-TIME:' + icsUtc(it.date, hm), 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'];
    return new Blob([lines.join('\r\n') + '\r\n'], { type: 'text/calendar;charset=utf-8' });
  }
  function setupAlarm(it) {
    var btn = $('d-alarm'), box = $('d-alarmbox'); box.hidden = true;
    btn.hidden = !(it.start && it.date && it.status !== 'Batal' && !it.allDay);
    if (btn.hidden) return;
    btn.onclick = function () {
      box.hidden = !box.hidden; if (box.hidden) return;
      var def = it.depart || hmAdd(it.start, -30);
      $('al-time').value = def;
      var android = /Android/i.test(navigator.userAgent), days = Math.round((Date.parse(it.date + 'T00:00:00Z') - Date.parse(todayIso() + 'T00:00:00Z')) / 86400000);
      $('al-note').textContent = t(it.depart ? 'al_note_dep' : 'al_note_start') + (android ? (days > 1 ? t('al_note_far') : t('al_note_android')) : '') + t('al_note_ics');
      var a = $('al-android'); a.hidden = !android || days > 1;
      var upd = function () {
        var v = $('al-time').value; if (!v) return;
        var p = v.split(':');
        a.href = 'intent:#Intent;action=android.intent.action.SET_ALARM;i.android.intent.extra.alarm.HOUR=' + (+p[0]) + ';i.android.intent.extra.alarm.MINUTES=' + (+p[1]) +
          ';S.android.intent.extra.alarm.MESSAGE=' + encodeURIComponent(it.title) + ';B.android.intent.extra.alarm.SKIP_UI=false;end';
      };
      $('al-time').oninput = upd; upd();
      $('al-ics').onclick = function () { var v = $('al-time').value; if (!v) return; downloadBlob(makeAlarmIcs(it, v), 'alarm-' + it.date + '.ics'); };
    };
  }
  function updOtw() {
    var tv = Number($('f-travel').value) || 0, s = $('f-start').value, out = $('f-otw');
    if (!tv || !s) { out.textContent = ''; return; }
    var p = s.split(':'), m = ((+p[0] * 60 + +p[1] - tv) % 1440 + 1440) % 1440;
    out.textContent = t('f_otw', { x: ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + m % 60).slice(-2) });
  }

  // saran jam kosong untuk tanggal yang dipilih (jadwal biasa)
  var freeTimer = 0, freeSeq = 0;
  function toMinF(s) { var p = (s || '').split(':'); return p.length > 1 ? +p[0] * 60 + +p[1] : null; }
  function hmF(m) { return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + m % 60).slice(-2); }
  function renderFree(box, r, onPick, labelKey) {
    box.innerHTML = '';
    box.hidden = false;
    box.appendChild(el('div', 'free-l', t(r.picks.length ? labelKey : 'free_none')));
    var row = el('div', 'chips');
    r.picks.forEach(function (p) {
      var b = el('button', 'chip-b', p.start + ' - ' + p.end); b.type = 'button';
      b.addEventListener('click', function () { onPick(p); });
      row.appendChild(b);
    });
    box.appendChild(row);
  }
  function loadFree() {
    clearTimeout(freeTimer);
    freeTimer = setTimeout(function () {
      var box = $('f-free'), d = $('f-date').value;
      if (!box) return;
      if (!d || !formState || fPat !== 'one' || fSeriesAll) { box.hidden = true; return; }
      var s = toMinF($('f-start').value), e = toMinF($('f-end').value);
      var dur = s != null && e != null && e > s ? e - s : 60;
      var seq = ++freeSeq;
      api('jadwalFree', { date: d, dur: dur, id: formState.id || '' }).then(function (r) {
        if (seq !== freeSeq) return;
        renderFree(box, r, function (p) {
          $('f-start').value = p.start;
          if (!$('f-end').value || toMinF($('f-end').value) <= toMinF(p.start)) $('f-end').value = p.end;
          updOtw(); schedClash();
        }, 'free_lbl');
      }).catch(function () { box.hidden = true; });
    }, 450);
  }
  var packTimer = 0, packSeq = 0;
  function loadPackFree() {
    clearTimeout(packTimer);
    packTimer = setTimeout(function () {
      var box = $('bf-packfree'), d = $('bf-from').value;
      if (!box) return;
      if (!d || !$('bf-pack').checked) { box.hidden = true; return; }
      var seq = ++packSeq;
      api('jadwalFree', { date: isoAdd(d, -1), dur: 45 }).then(function (r) {
        if (seq !== packSeq) return;
        renderFree(box, r, function (p) { $('bf-packtime').value = p.start; }, 'free_pack');
      }).catch(function () { box.hidden = true; });
    }, 450);
  }

  function readForm() {
    var rem = [], erem = [];
    $('f-rem').querySelectorAll('input:checked').forEach(function (c) { rem.push(Number(c.value)); });
    $('f-erem').querySelectorAll('input:checked').forEach(function (c) { erem.push(Number(c.value)); });
    return {
      id: formState.id || undefined, title: $('f-title').value.trim(), date: $('f-date').value, start: $('f-start').value, end: $('f-end').value,
      location: $('f-loc').value.trim(), maps: $('f-maps').value.trim(), notes: $('f-notes').value.trim(),
      guests: $('f-guests').value, reminders: rem, emailRem: erem, travel: Number($('f-travel').value) || 0, status: $('f-status').value, prio: prioGet('f-prio')
    };
  }

  function submitForm(ev) {
    ev.preventDefault();
    if (state.saving || !formState) return;
    if (fPat !== 'one' && !formState.id) { submitMulti(); return; }
    if (fSeriesAll) { submitSeriesAll(); return; }
    var item = readForm();
    if (!item.title) { say('jf-msg', t('v_title'), 'err'); $('f-title').focus(); return; }
    if (!item.date) { say('jf-msg', t('v_date'), 'err'); $('f-date').focus(); return; }
    if (item.reminders.length > 5) { say('jf-msg', t('f_rem'), 'err'); return; }
    state.saving = true;
    $('jf-save').disabled = true;
    lockUi($('jf'), true, '.msg');
    say('jf-msg', t('saving'));
    api('jadwalSave', { item: item, key: formState._key })
      .then(function (r) {
        closeForm();
        homeStale = true;
        if (tab === 'home') { homeStale = false; refresh(); }
        say('j-msg', r.syncError ? t('j_sync_err') + r.syncError : t('j_saved'), r.syncError ? 'err' : 'ok');
        if (calMode !== 'list') { loadCal(true); return; }
        // lompat ke daftar yang memuat jadwal ini
        var today = jData ? jData.today : '';
        if (r.item.status === 'Batal') jScope = 'cancelled'; else if (r.item.date && r.item.date < today) jScope = 'past'; else jScope = 'upcoming';
        document.querySelectorAll('.seg-b').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-scope') === jScope); });
        return api('jadwalList', { scope: jScope }).then(function (d) { jData = d; renderJadwal(); });
      })
      .catch(function (e) {
        if (e && e.code === 'unauthorized') { logout(t('err_unauthorized')); return; }
        say('jf-msg', errText(e), 'err');
      })
      .then(function () { state.saving = false; $('jf-save').disabled = false; lockUi($('jf'), false); });
  }

  // ---------- catatan ----------
  var nData = null, nTag = '', nForm = null, nSaving = false;

  function loadCatatan() {
    say('n-msg', t('loading'));
    api('catatanList')
      .then(function (d) { nData = d; say('n-msg', ''); renderNotes(); })
      .catch(function (e) { if (e && e.code === 'unauthorized') logout(t('err_unauthorized')); else say('n-msg', errText(e), 'err'); });
  }

  function renderNotes() {
    var tb = $('n-tags'), box = $('n-list');
    if (!tb || !box) return;
    tb.innerHTML = ''; box.innerHTML = '';
    if (!nData) return;
    if (nData.tags.length) {
      var all = el('button', 'chip-t' + (nTag ? '' : ' on'), t('n_all')); all.type = 'button';
      all.addEventListener('click', function () { nTag = ''; renderNotes(); });
      tb.appendChild(all);
      nData.tags.forEach(function (g) {
        var b = el('button', 'chip-t' + (nTag.toLowerCase() === g.toLowerCase() ? ' on' : ''), g); b.type = 'button';
        b.addEventListener('click', function () { nTag = (nTag.toLowerCase() === g.toLowerCase()) ? '' : g; renderNotes(); });
        tb.appendChild(b);
      });
    }
    var q = ($('n-q').value || '').trim().toLowerCase();
    var list = nData.items.filter(function (n) {
      if (nTag && n.tags.map(function (x) { return x.toLowerCase(); }).indexOf(nTag.toLowerCase()) < 0) return false;
      return !q || (n.title + ' ' + n.body + ' ' + n.tags.join(' ')).toLowerCase().indexOf(q) >= 0;
    });
    if (!list.length) { box.appendChild(el('p', 'empty', t(nData.items.length ? 'n_none' : 'n_empty'))); return; }
    list.forEach(function (n) {
      var d = el('article', 'note');
      if (n.title) d.appendChild(el('h3', 'note-t', n.title));
      d.appendChild(el('div', 'note-time', String(n.time || '').slice(0, 16)));
      d.appendChild(el('p', 'note-b', n.body));
      if (n.tags.length) { var tg = el('div', 'note-tags'); n.tags.forEach(function (x) { tg.appendChild(el('span', 'note-tag', x)); }); d.appendChild(tg); }
      var act = el('div', 'note-act');
      if (n.body.length > 220 || n.body.split('\n').length > 5) {
        var mb = el('button', 'lnk', t('n_more')); mb.type = 'button';
        mb.addEventListener('click', function () { var o = d.classList.toggle('open'); mb.textContent = t(o ? 'n_less' : 'n_more'); });
        act.appendChild(mb);
      }
      var be = el('button', 'lnk', t('n_edit')); be.type = 'button'; be.addEventListener('click', function () { openNote(n); });
      var bd = el('button', 'lnk danger', t('n_del')); bd.type = 'button'; bd.addEventListener('click', function () { delNote(n, bd); });
      act.appendChild(be); act.appendChild(bd);
      d.appendChild(act);
      box.appendChild(d);
    });
  }

  function openNote(n) {
    nForm = { id: n ? n.id : '', _key: newKey() };
    $('nf-title').textContent = t(n ? 'n_edit_t' : 'n_new');
    $('nf-t').value = n ? n.title : ''; $('nf-b').value = n ? n.body : ''; $('nf-g').value = n ? n.tags.join(', ') : '';
    say('nf-msg', '');
    $('nsheet').hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(function () { $('nf-b').focus(); }, 50);
  }
  function closeNote() {
    var sh = $('nsheet');
    if (sh) sh.hidden = true;
    nForm = null;
    syncScroll();
  }

  function submitNote(ev) {
    ev.preventDefault();
    if (nSaving || !nForm) return;
    var item = { id: nForm.id || undefined, title: $('nf-t').value.trim(), body: $('nf-b').value, tags: $('nf-g').value };
    if (!item.title && !item.body.trim()) { say('nf-msg', t('v_note'), 'err'); return; }
    nSaving = true; $('nf-save').disabled = true; lockUi($('nf'), true, '.msg'); say('nf-msg', t('saving'));
    api('catatanSave', { item: item, key: nForm._key })
      .then(function () { closeNote(); return api('catatanList').then(function (d) { nData = d; renderNotes(); say('n-msg', t('n_saved'), 'ok'); }); })
      .catch(function (e) { if (e && e.code === 'unauthorized') logout(t('err_unauthorized')); else say('nf-msg', errText(e), 'err'); })
      .then(function () { nSaving = false; $('nf-save').disabled = false; lockUi($('nf'), false); });
  }

  function delNote(n, btn) {
    if (!window.confirm(t('n_del_confirm'))) return;
    btn.disabled = true;
    lockBox($('n-list'), true);
    api('catatanDelete', { id: n.id })
      .then(function () { return api('catatanList').then(function (d) { nData = d; renderNotes(); say('n-msg', t('n_deleted'), 'ok'); }); })
      .catch(function (e) { btn.disabled = false; if (e && e.code === 'unauthorized') logout(t('err_unauthorized')); else say('n-msg', errText(e), 'err'); })
      .then(function () { lockBox($('n-list'), false); });
  }

  // ---------- kartu detail jadwal ----------
  function titleBtn(it) {
    var b = el('button', 'ev-title ev-open', it.title); b.type = 'button';
    b.addEventListener('click', function () { openDetail(it); });
    if (it.prio !== 'Penting') return b;
    var wrap = el('span', 'ev-tw'); wrap.appendChild(b); wrap.appendChild(el('span', 'ptag', t('prio_Penting')));
    return wrap;
  }

  function dlRow(dl, label, val) {
    var r = el('div', 'row');
    r.appendChild(el('dt', '', label));
    var dd = el('dd', '');
    if (val && val.nodeType) dd.appendChild(val); else dd.textContent = val == null || val === '' ? t('d_none') : val;
    r.appendChild(dd); dl.appendChild(r);
  }

  function ensureJData(cb) {
    if (jData) { cb(); return; }
    api('jadwalList', { scope: 'upcoming' }).then(function (d) { jData = d; cb(); })
      .catch(function (e) { if (e && e.code === 'unauthorized') logout(t('err_unauthorized')); else say('app-msg', errText(e), 'err'); });
  }

  function openDetail(it) {
    var w = wibNow();
    var todayYmd = w.getFullYear() + ('0' + (w.getMonth() + 1)).slice(-2) + ('0' + w.getDate()).slice(-2);
    $('d-when').textContent = it.error ? t('j_fix').replace(/: $/, '') : dayLabel(it.ymd) + ' · ' + (it.allDay ? t('allday') : it.start + (it.end ? ' - ' + it.end : '') + ' WIB');
    $('d-title').textContent = it.title;
    var tg = $('d-tags'); tg.innerHTML = '';
    if (it.status === 'Draf' || it.status === 'Batal') tg.appendChild(el('span', 'note-tag', t(it.status === 'Draf' ? 'st_Draf' : 'st_Batal')));
    var dl = $('d-rows'); dl.innerHTML = '';
    if (it.error) dlRow(dl, '!', it.error);
    var loc = document.createDocumentFragment();
    if (it.location) loc.appendChild(document.createTextNode(it.location));
    var mu = safeUrl(it.maps);
    if (mu) {
      if (it.location) loc.appendChild(document.createTextNode('\n'));
      var a = el('a', '', t('maps')); a.href = mu; a.target = '_blank'; a.rel = 'noopener noreferrer'; loc.appendChild(a);
    }
    dlRow(dl, t('d_loc'), loc.childNodes.length ? loc : '');
    if (it.meet) { var ml = el('a', '', it.meet); ml.href = it.meet; ml.target = '_blank'; ml.rel = 'noopener noreferrer'; dlRow(dl, 'Google Meet', ml); }
    dlRow(dl, t('d_guests'), it.guests && it.guests.length ? it.guests.join('\n') : '');
    dlRow(dl, t('d_rem'), it.reminders && it.reminders.length ? it.reminders.map(remLabel).join(', ') + ' ' + t('d_before') : t('d_no_rem'));
    dlRow(dl, t('d_erem'), it.emailRem && it.emailRem.length ? it.emailRem.map(remLabel).join(', ') + ' ' + t('d_before') : '');
    dlRow(dl, t('d_travel'), it.depart ? t('d_otw_at', { x: it.depart, n: it.travel }) : '');
    dlRow(dl, t('d_notes'), it.notes);
    dlRow(dl, t('d_sync'), it.sync);
    say('d-msg', '');
    var cancelled = it.status === 'Batal';
    $('d-cancel').textContent = t(cancelled ? 'j_restore' : 'j_cancel');
    $('d-mail').hidden = !(it.status === 'Aktif' && !it.error && it.ymd >= todayYmd);
    $('d-makeup').hidden = !(it.series && (it.kind === 'Kelas' || it.kind === 'Make-up'));
    $('d-makeup').onclick = function () { closeDetail(); openMakeup(it, null); };
    var isMulti = !!(it.series && (it.kind === 'Multi' || it.kind === 'Rutinitas'));
    $('d-series').hidden = !(isMulti && it.status !== 'Batal');
    $('d-series-edit').hidden = !(isMulti && it.status !== 'Batal');
    $('d-series-restore').hidden = !(isMulti && it.status === 'Batal');
    $('d-edit').textContent = t(isMulti ? 'p_edit_one' : 'j_edit');
    $('d-copy').hidden = !(!it.error && (!it.kind || it.kind === 'Multi' || it.kind === 'Rutinitas'));
    $('d-copy').onclick = function () {
      closeDetail();
      ensureJData(function () {
        openForm(null, { title: String(it.title || '').replace(/\s*\(Hari \d+\/\d+\)\s*$/, ''), date: it.date ? isoAdd(it.date, 7) : '', start: it.start, end: it.end, location: it.location, maps: it.maps, notes: it.notes, guests: it.guests || [], reminders: it.reminders || [] });
        say('jf-msg', t('p_copy_hint'), '');
      });
    };
    $('d-series-edit').onclick = function () {
      closeDetail();
      ensureJData(function () {
        var c = JSON.parse(JSON.stringify(it)); c.title = String(c.title || '').replace(/\s*\(Hari \d+\/\d+\)\s*$/, '');
        openForm(c, { seriesAll: true });
      });
    };
    $('d-series-restore').onclick = function () {
      var card = $('dsheet').firstElementChild;
      lockUi(card, true, '.msg'); say('d-msg', t('saving'));
      api('jadwalSeriesRestore', { series: it.series })
        .then(function (r) {
          closeDetail(); homeStale = true;
          if (tab === 'jadwal') reloadJadwalView(true); else if (tab === 'home') { homeStale = false; refresh(); }
          say(tab === 'jadwal' ? 'j-msg' : 'app-msg', r.syncError ? t('j_sync_err') + r.syncError : t('p_restored', { n: r.count }), r.syncError ? 'err' : 'ok');
        })
        .catch(function (e) { if (e && e.code === 'unauthorized') logout(t('err_unauthorized')); else say('d-msg', errText(e), 'err'); })
        .then(function () { lockUi(card, false); });
    };
    $('d-series').onclick = function () {
      if (!window.confirm(t('p_confirm_series'))) return;
      var card = $('dsheet').firstElementChild;
      lockUi(card, true, '.msg'); say('d-msg', t('saving'));
      api('jadwalSeriesCancel', { series: it.series })
        .then(function (r) {
          closeDetail(); homeStale = true;
          if (tab === 'jadwal') reloadJadwalView(true); else if (tab === 'home') { homeStale = false; refresh(); }
          say(tab === 'jadwal' ? 'j-msg' : 'app-msg', r.syncError ? t('j_sync_err') + r.syncError : t('p_series_done', { n: r.count }), r.syncError ? 'err' : 'ok');
        })
        .catch(function (e) { if (e && e.code === 'unauthorized') logout(t('err_unauthorized')); else say('d-msg', errText(e), 'err'); })
        .then(function () { lockUi(card, false); });
    };
    $('d-edit').onclick = function () { closeDetail(); if (it.kind === 'Meeting') { openMt(parseMeetItem(it)); return; } ensureJData(function () { openForm(it); }); };
    $('d-mail').onclick = function () { closeDetail(); pendingEvent = it.id; switchTab('surat'); showCompose(); };
    $('d-histbox').hidden = true; $('d-histbox').innerHTML = ''; setupAlarm(it);
    $('d-hist').onclick = function () {
      var bx = $('d-histbox'); bx.hidden = false; bx.textContent = '…';
      api('riwayatList', { id: it.id }).then(function (r) {
        histRender(bx, r.items, function () { closeDetail(); });
      }).catch(function (e) { bx.hidden = true; say('d-msg', errText(e), 'err'); });
    };
    $('d-cancel').onclick = function () {
      if (!cancelled && !window.confirm(t('j_confirm_cancel', { t: it.title }))) return;
      var card = $('dsheet').firstElementChild;
      lockUi(card, true, '.msg'); say('d-msg', t('saving'));
      api('jadwalStatus', { id: it.id, status: cancelled ? 'Aktif' : 'Batal' })
        .then(function (r) {
          closeDetail(); homeStale = true;
          if (tab === 'jadwal') reloadJadwalView(true); else if (tab === 'home') { homeStale = false; refresh(); }
          if (r.syncError) say(tab === 'jadwal' ? 'j-msg' : 'app-msg', t('j_sync_err') + r.syncError, 'err');
        })
        .catch(function (e) { if (e && e.code === 'unauthorized') logout(t('err_unauthorized')); else say('d-msg', errText(e), 'err'); })
        .then(function () { lockUi(card, false); });
    };
    $('dsheet').hidden = false; syncScroll();
  }
  function closeDetail() { $('dsheet').hidden = true; syncScroll(); }

  // ---------- riwayat surat ----------
  var sMode = 'list', sHist = null, sHistStale = true, sBannerTried = false, pendingEvent = '', vSeq = 0;

  function showSuratList() {
    sMode = 'list';
    $('s-list-view').hidden = false; $('s-compose-view').hidden = true;
    if (sHistStale || !sHist) loadSuratHist(); else renderHist();
    loadQueue(); loadRsvp();
  }
  function showCompose() {
    sMode = 'compose';
    $('s-list-view').hidden = true; $('s-compose-view').hidden = false;
    loadSurat();
    applyPendingEvent();
    window.scrollTo(0, 0);
  }
  function applyPendingEvent() {
    applyPendingContact();
    if (!pendingEvent || !sCtx) return;
    var sel = $('s-ev'), want = pendingEvent;
    pendingEvent = '';
    sel.value = want;
    if (sel.value === want) sel.dispatchEvent(new Event('change'));
  }

  function loadSuratHist() {
    if (!sHist) say('sh-msg', t('loading'));
    api('suratHistory')
      .then(function (d) { sHist = d; sHistStale = false; say('sh-msg', ''); renderHist(); })
      .catch(function (e) { if (e && e.code === 'unauthorized') logout(t('err_unauthorized')); else say('sh-msg', errText(e), 'err'); });
  }

  function renderHist() {
    var box = $('sh-list');
    box.innerHTML = '';
    if (!sHist) return;
    if (!sHist.items.length) { box.appendChild(el('p', 'empty', t('sh_empty'))); return; }
    var todayYmd = sHist.today.replace(/-/g, ''), tomorrowYmd = addDaysYmd(sHist.today, 1);
    var cur = null, blk = null;
    sHist.items.forEach(function (m) {
      var ymd = String(m.time || '').slice(0, 10).replace(/-/g, '');
      if (!/^\d{8}$/.test(ymd)) ymd = todayYmd;
      if (ymd !== cur) { cur = ymd; blk = dayBlock(ymd, todayYmd, tomorrowYmd); box.appendChild(blk.box); }
      var d = el('div', 'mail hmail');
      var sb = el('div', 'mail-subj');
      var ob = el('button', 'mail-open', m.subject || '-'); ob.type = 'button';
      ob.addEventListener('click', function () { openMail(m); });
      sb.appendChild(ob); d.appendChild(sb);
      var meta = el('div', 'mail-meta');
      var ok = (m.result || '').toLowerCase() === 'terkirim';
      meta.appendChild(el('span', 'mail-res' + (ok ? '' : ' bad'), ok ? t('sent') : (m.result || '?')));
      var parts = [t('to_') + ' ' + m.to];
      if (m.attachments) parts.push(t('att_') + ': ' + m.attachments);
      parts.push(String(m.time || '').slice(11, 16));
      meta.appendChild(document.createTextNode(parts.join(' · ')));
      d.appendChild(meta);
      blk.body.appendChild(d);
    });
  }

  function ensureBanner(cb) {
    if (sBanner || sBannerTried) { cb(); return; }
    sBannerTried = true;
    api('suratBanner').then(function (b) { sBanner = b.banner || ''; cb(); }).catch(function () { cb(); });
  }

  function openMail(m) {
    var seq = ++vSeq;
    $('v-time').textContent = String(m.time || '').slice(0, 16);
    $('v-subj').textContent = m.subject || '-';
    var dl = $('v-rows'); dl.innerHTML = '';
    dlRow(dl, t('v_to'), m.to);
    if (m.cc) dlRow(dl, t('v_cc'), m.cc);
    if (m.attachments) dlRow(dl, t('v_att'), m.attachments);
    dlRow(dl, t('v_by'), m.by);
    dlRow(dl, t('v_lang') + ' / ' + t('v_tpl'), (m.lang || '-') + ' · ' + (m.template || '-'));
    say('v-note', t('v_loading'));
    var fr = $('v-prev'); fr.hidden = true; fr.srcdoc = '';
    $('vsheet').hidden = false; syncScroll();
    api('suratView', { row: m.row, time: m.time })
      .then(function (r) {
        if (seq !== vSeq) return;
        if (!r.html) { say('v-note', t('v_nodata')); return; }
        ensureBanner(function () {
          if (seq !== vSeq) return;
          fr.srcdoc = sBanner ? r.html.split('cid:banner').join(sBanner) : r.html;
          fr.hidden = false; say('v-note', '');
        });
      })
      .catch(function (e) {
        if (seq !== vSeq) return;
        if (e && e.code === 'unauthorized') { closeMail(); logout(t('err_unauthorized')); } else say('v-note', errText(e), 'err');
      });
  }
  function closeMail() { vSeq++; $('vsheet').hidden = true; $('v-prev').srcdoc = ''; syncScroll(); }

  // ---------- surat ----------
  var sCtx = null, sBanner = '', sValues = {}, sDirty = false, sShape = '', sTimer = null, sFileTimer = null, sSeq = 0;
  var sArmed = false, sArmTimer = null, sBusy = false, sFilesBad = false, sFilesBusy = false, sKey = '', sDone = false, sMapsAuto = '';
  var EVENT_KEYS = ['judul', 'tanggal', 'jam', 'lokasi'];
  var PARTS = ['auto', 'pagi', 'siang', 'sore', 'malam', 'none'];

  function sl() { return $('s-lang').value; }
  function typeOf(k) {
    if (/(^tanggal$|_tanggal$|_date$)/.test(k)) return 'date';
    if (/(^jam$|_jam$|_time$)/.test(k)) return 'time';
    if (/(_panjang$|_long$)/.test(k)) return 'long';
    return 'text';
  }
  function labelOf(k) {
    var known = sCtx && sCtx.labels[k];
    if (known) return known[sl() === 'EN' ? 1 : 0];
    var x = k.replace(/(_panjang|_long|_tanggal|_date|_jam|_time)$/, '').replace(/_/g, ' ');
    return x.charAt(0).toUpperCase() + x.slice(1);
  }
  function dayText(iso, l) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return '';
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    var lk = l === 'EN' ? 'en' : 'id';
    return DAYS[lk][d.getUTCDay()] + ', ' + (+m[3]) + ' ' + MONTHS[lk][+m[2] - 1] + ' ' + m[1];
  }
  function sKeys() {
    var out = [], seen = {}, re = /\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, m, src = $('s-subject').value + '\n' + $('s-body').value;
    var auto = $('s-ev').value ? EVENT_KEYS.concat(['nama']) : ['nama'];
    while ((m = re.exec(src))) { if (auto.indexOf(m[1]) < 0 && !seen[m[1]]) { seen[m[1]] = 1; out.push(m[1]); } }
    return out;
  }

  function setUploadLabel() {
    var lb = document.querySelector('[data-i18n="s_upload"]');
    if (lb) lb.textContent = t('s_upload', { mb: upMB() });
  }

  function loadSurat() {
    if (sCtx) return;
    say('s-msg', t('s_loading'));
    api('suratContext')
      .then(function (d) {
        sCtx = d;
        $('s-sender').textContent = d.sender;
        setUploadLabel();
        var w = $('s-warn');
        w.hidden = true;
        if (lastPing && !lastPing.senderOk) { w.hidden = false; w.textContent = t('s_sender_warn'); }
        fillEvents(); fillTemplates(); fillParts();
        applyPendingEvent();
        say('s-msg', '');
        doPreview();
        if (d.hasBanner && !sBanner) api('suratBanner').then(function (b) { sBanner = b.banner || ''; doPreview(); }).catch(function () { /* abaikan */ });
      })
      .catch(function (e) { if (e && e.code === 'unauthorized') logout(t('err_unauthorized')); else say('s-msg', errText(e), 'err'); });
  }

  function fillParts() {
    var sel = $('s-part'), cur = sel.value || 'auto';
    sel.innerHTML = '';
    PARTS.forEach(function (p) { var o = el('option', '', t('s_part_' + p)); o.value = p; sel.appendChild(o); });
    sel.value = cur;
  }
  function fillEvents() {
    var sel = $('s-ev'), cur = sel.value;
    sel.innerHTML = '';
    var o0 = el('option', '', t('s_none')); o0.value = ''; sel.appendChild(o0);
    sCtx.events.forEach(function (e) { var o = el('option', '', e.label); o.value = e.id; o.setAttribute('data-maps', e.maps || ''); sel.appendChild(o); });
    sel.value = cur;
  }
  function hasLang(tp, l) { return !!(tp[l] && tp[l].body); }
  function currentTpl() {
    var id = parseInt($('s-tpl').value, 10);
    if (!id || !sCtx) return null;
    return sCtx.templates.filter(function (x) { return x.id === id; })[0] || null;
  }
  function fillTemplates() {
    var l = sl(), sel = $('s-tpl'), prev = sel.value;
    sel.innerHTML = '';
    var o0 = el('option', '', t('s_free')); o0.value = ''; sel.appendChild(o0);
    sCtx.templates.forEach(function (x) {
      var ok = hasLang(x, l);
      var o = el('option', '', x.name + (ok ? '' : ' ' + t('s_no_ver', { l: l === 'EN' ? 'English' : 'Indonesia' })));
      o.value = x.id; o.disabled = !ok; sel.appendChild(o);
    });
    sel.value = prev;
    if (sel.value !== prev) sel.value = '';
  }
  function applyTemplate() {
    var tp = currentTpl(), v = tp && tp[sl()];
    if (!v || !v.body) return;
    $('s-subject').value = v.subject; $('s-body').value = v.body; $('s-card').value = v.title || '';
    sDirty = false;
    rebuildFields(true); schedPreview();
    say('s-msg', t('s_tpl_loaded'), 'ok');
  }

  function rebuildFields(force) {
    var keys = sKeys(), shape = keys.join('|');
    if (shape === sShape && !force) return;
    sShape = shape;
    var box = $('s-fields');
    box.innerHTML = '';
    keys.forEach(function (k) {
      var type = typeOf(k), wrap = el('label', 'fl');
      wrap.appendChild(el('span', '', labelOf(k)));
      var inp = document.createElement(type === 'long' ? 'textarea' : 'input');
      if (type === 'long') inp.rows = 3;
      else inp.type = type === 'date' ? 'date' : type === 'time' ? 'time' : 'text';
      if (type === 'date' && sCtx) inp.min = sCtx.today;
      inp.id = 'sf_' + k;
      inp.value = sValues[k] || '';
      inp.addEventListener('input', function () { sValues[k] = inp.value; updateDayNames(); schedPreview(); });
      wrap.appendChild(inp);
      if (type === 'date') { var dn = el('div', 'dn'); dn.id = 'dn_' + k; wrap.appendChild(dn); }
      box.appendChild(wrap);
    });
    updateDayNames();
  }
  function updateDayNames() {
    sKeys().forEach(function (k) { if (typeOf(k) === 'date') { var e = $('dn_' + k); if (e) e.textContent = dayText(sValues[k], sl()); } });
  }

  function collectMail() {
    var fields = {};
    sKeys().forEach(function (k) { fields[k] = (sValues[k] || '').trim(); });
    return {
      to: $('s-to').value, cc: $('s-cc').value, nama: $('s-nama').value, lang: sl(), part: $('s-part').value,
      eventId: $('s-ev').value, templateId: $('s-tpl').value, subject: $('s-subject').value, body: $('s-body').value,
      title: $('s-card').value, maps: $('s-maps').value, fields: fields, files: $('s-files').value,
      uploads: sUps.filter(function (u) { return u.status === 'ok'; }).map(function (u) { return u.id; }),
      ics: $('s-ics').checked && !!$('s-ev').value,
      rsvp: $('s-rsvp').checked, rsvpBy: $('s-rsvp').checked ? $('s-rsvp-by').value : '', rsvpBase: $('s-rsvp').checked ? rsvpBase() : ''
    };
  }

  function schedPreview() { disarm(); clearTimeout(sTimer); sTimer = setTimeout(doPreview, 500); }
  function doPreview() {
    if (!sCtx) return;
    var seq = ++sSeq;
    api('suratPreview', { mail: collectMail() })
      .then(function (r) {
        if (seq !== sSeq) return;
        $('s-subj').textContent = r.subject || '-';
        $('s-hello').textContent = r.greeting; $('s-close').textContent = r.closing;
        $('s-prev').srcdoc = sBanner ? r.html.split('cid:banner').join(sBanner) : r.html;
      })
      .catch(function (e) { if (seq === sSeq && !(e && e.code === 'unauthorized')) say('s-msg', errText(e), 'err'); else if (e && e.code === 'unauthorized') logout(t('err_unauthorized')); });
  }

  // ---------- lampiran dari perangkat ----------
  var sUps = [], sUpQueue = Promise.resolve(), sDriveCount = 0, sDriveBytes = 0;
  var BLOCKED_EXT = /\.(exe|bat|cmd|com|scr|vbs|vbe|js|jse|jar|msi|msp|dll|cpl|lnk|pif|reg|wsf|wsh|ps1|apk|dmg)$/i;

  function fmtSize(n) { return n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; }
  function upMB() { return (sCtx && sCtx.uploadMaxMB) || 10; }
  function readB64(file) {
    return new Promise(function (res, rej) {
      var r = new FileReader();
      r.onload = function () { var x = String(r.result); res(x.slice(x.indexOf(',') + 1)); };
      r.onerror = function () { rej({ code: 'read', message: file.name }); };
      r.readAsDataURL(file);
    });
  }

  function limitMsg() {
    if (!sCtx) return '';
    var okUps = sUps.filter(function (u) { return u.status === 'ok'; });
    if (sDriveCount + okUps.length > sCtx.attachMax) return t('s_e_limit_files', { n: sCtx.attachMax });
    var bytes = sDriveBytes; okUps.forEach(function (u) { bytes += u.size; });
    if (bytes > sCtx.attachMaxMB * 1048576) return t('s_e_limit_mb', { mb: sCtx.attachMaxMB });
    return '';
  }

  function renderUps() {
    var box = $('s-ups'); box.innerHTML = '';
    sUps.forEach(function (u) {
      var row = el('div', 'up ' + (u.status === 'ok' ? 'good' : u.status === 'err' ? 'bad err' : 'busy'));
      row.appendChild(el('span', 'up-name', (u.status === 'ok' ? '✓ ' : u.status === 'err' ? '✗ ' : '') + u.name + (u.status === 'err' ? ': ' + u.msg : u.status === 'busy' ? ' (' + t('s_up_busy') + ')' : '')));
      row.appendChild(el('span', 'up-size', fmtSize(u.size)));
      if (u.status !== 'busy') {
        var x = el('button', 'lnk danger', t('s_up_x')); x.type = 'button';
        x.addEventListener('click', function () { removeUp(u); });
        row.appendChild(x);
      }
      box.appendChild(row);
    });
    var lm = limitMsg(), lb = $('s-limit'); lb.innerHTML = '';
    if (lm) lb.appendChild(el('div', 'bad', lm));
  }

  function removeUp(u) {
    sUps = sUps.filter(function (x) { return x !== u; });
    renderUps();
    if (u.status === 'ok' && u.id) api('suratUploadRemove', { id: u.id }).catch(function () { /* abaikan */ });
  }

  function addFiles(list) {
    if (!sCtx || sBusy || sDone) return;
    Array.prototype.forEach.call(list, function (file) {
      var u = { name: file.name, size: file.size, status: 'busy', id: '', msg: '' };
      sUps.push(u);
      if (file.size > upMB() * 1048576) { u.status = 'err'; u.msg = t('s_up_big', { mb: upMB() }); return; }
      if (BLOCKED_EXT.test(file.name)) { u.status = 'err'; u.msg = t('s_up_type'); return; }
      // satu per satu, supaya koneksi HP tidak tersedak
      sUpQueue = sUpQueue.then(function () {
        if (sUps.indexOf(u) < 0) return;
        return readB64(file)
          .then(function (data) { return api('suratUpload', { name: file.name, mime: file.type || '', data: data }); })
          .then(function (r) { u.id = r.id; u.name = r.name; u.size = r.size; u.status = 'ok'; })
          .catch(function (e) {
            if (e && e.code === 'unauthorized') { logout(t('err_unauthorized')); return; }
            u.status = 'err'; u.msg = errText(e);
          });
      }).then(renderUps, renderUps);
    });
    renderUps();
  }

  function schedFiles() {
    clearTimeout(sFileTimer);
    var txt = $('s-files').value.trim(), box = $('s-filelist');
    sFilesBad = false; box.innerHTML = '';
    if (!txt) { sFilesBusy = false; sDriveCount = 0; sDriveBytes = 0; renderUps(); return; }
    box.appendChild(el('span', 'tiny', t('s_checking')));
    sFilesBusy = true;
    sFileTimer = setTimeout(function () {
      api('suratCheckFiles', { files: $('s-files').value })
        .then(function (items) {
          sFilesBusy = false; box.innerHTML = '';
          var n = 0; sDriveBytes = 0;
          items.forEach(function (it) {
            if (it.ok) { n++; sDriveBytes += it.size || 0; box.appendChild(el('div', 'good', '✓ ' + it.name + (it.size ? ' (' + (it.size / 1048576).toFixed(2) + ' MB)' : ''))); }
            else { sFilesBad = true; box.appendChild(el('div', 'bad', '✗ ' + it.name + ': ' + it.reason)); }
          });
          sDriveCount = n;
          if (sCtx && n > sCtx.attachMax) { sFilesBad = true; box.appendChild(el('div', 'bad', t('s_max_files', { n: sCtx.attachMax }))); }
          renderUps();
        })
        .catch(function (e) { sFilesBusy = false; sFilesBad = true; box.innerHTML = ''; box.appendChild(el('div', 'bad', errText(e))); });
    }, 700);
  }

  function arm() {
    sArmed = true;
    $('s-send').textContent = t(schedOn() ? 's_sched_confirm' : 's_send_confirm', { to: $('s-to').value.trim() });
    clearTimeout(sArmTimer); sArmTimer = setTimeout(disarm, 5000);
  }
  function disarm() { sArmed = false; clearTimeout(sArmTimer); $('s-send').textContent = sendLabel(); }
  function setBusy(b) { sBusy = b; $('s-send').disabled = b || sDone; $('s-test').disabled = b || sDone; lockUi($('sf'), b || sDone, '.msg, .bar'); }

  function doSend(test) {
    if (sBusy || sDone) return;
    if (!test && !$('s-to').value.trim()) { say('s-msg', t('s_e_to'), 'err'); return; }
    if (!$('s-subject').value.trim()) { say('s-msg', t('s_e_subject'), 'err'); return; }
    if (!$('s-body').value.trim()) { say('s-msg', t('s_e_body'), 'err'); return; }
    var miss = sKeys().filter(function (k) { return !(sValues[k] || '').trim(); }).map(labelOf);
    if (miss.length) { say('s-msg', t('s_e_fields', { f: miss.join(', ') }), 'err'); return; }
    if ($('s-files').value.trim() && sFilesBusy) { say('s-msg', t('s_e_files_busy'), 'err'); return; }
    if (sFilesBad) { say('s-msg', t('s_e_files_bad'), 'err'); return; }
    if (sUps.some(function (u) { return u.status === 'busy'; })) { say('s-msg', t('s_e_uploading'), 'err'); return; }
    var lm = limitMsg();
    if (lm) { say('s-msg', lm, 'err'); return; }
    if ($('s-ics').checked && !$('s-ev').value) { say('s-msg', t('s_e_ics'), 'err'); return; }
    if (!test && schedOn()) {
      if (!$('s-sd').value || !$('s-st').value) { say('s-msg', t('s_e_sched'), 'err'); return; }
      var w = wibNow(), nowS = isoOf(w.getFullYear(), w.getMonth() + 1, w.getDate()) + ' ' + pad2(w.getHours()) + ':' + pad2(w.getMinutes());
      if ($('s-sd').value + ' ' + $('s-st').value <= nowS) { say('s-msg', t('s_e_sched_past'), 'err'); return; }
    }
    if (!test && !sArmed) { arm(); return; }
    disarm();
    setBusy(true);
    say('s-msg', t(test ? 's_sending_test' : 's_sending'));
    var schedAt = !test && schedOn() ? $('s-sd').value + ' ' + $('s-st').value : '';
    (schedAt ? api('suratSchedule', { mail: collectMail(), at: schedAt, key: sKey }) : api('suratSend', { mail: collectMail(), test: test, key: test ? undefined : sKey }))
      .then(function (r) {
        var att = r.attachments && r.attachments.length ? t('s_att', { n: r.attachments.length, names: r.attachments.join(', ') }) : t('s_noatt');
        if (schedAt) { sDone = true; sQ = null; setBusy(false); $('s-new').hidden = false; say('s-msg', t('s_ok_sched', { to: r.to, at: r.at }), 'ok'); return; }
        if (test) { setBusy(false); say('s-msg', t('s_ok_test', { to: r.to }) + att, 'ok'); return; }
        sDone = true;
        homeStale = true;
        sHistStale = true; rvData = null;
        setBusy(false);
        $('s-new').hidden = false;
        say('s-msg', t('s_ok_sent', { to: r.to }) + att + (r.logError ? t('s_log_err') + r.logError : ''), r.logError ? 'err' : 'ok');
      })
      .catch(function (e) {
        setBusy(false);
        if (e && e.code === 'unauthorized') { logout(t('err_unauthorized')); return; }
        say('s-msg', errText(e), 'err');
      });
  }

  function resetSurat(silent) {
    ['s-to', 's-cc', 's-nama', 's-card', 's-maps', 's-subject', 's-body', 's-files'].forEach(function (id) { var e = $(id); if (e) e.value = ''; });
    if ($('s-tpl')) $('s-tpl').value = '';
    if ($('s-ev')) $('s-ev').value = '';
    sUps = []; sDriveCount = 0; sDriveBytes = 0; if ($('s-ups')) renderUps();
    sValues = {}; sShape = ''; sDirty = false; sDone = false; sFilesBad = false; sFilesBusy = false; sMapsAuto = '';
    sKey = newKey();
    if ($('s-fields')) $('s-fields').innerHTML = '';
    if ($('s-filelist')) $('s-filelist').innerHTML = '';
    if ($('s-new')) $('s-new').hidden = true;
    if ($('s-ics')) $('s-ics').checked = false;
    if ($('s-rsvp')) { $('s-rsvp').checked = false; $('s-rsvp-box').hidden = true; $('s-rsvp-by').value = ''; }
    if ($('s-sched')) { $('s-sched').checked = false; $('s-sched-box').hidden = true; $('s-sd').value = ''; $('s-st').value = ''; }
    if ($('sf')) lockUi($('sf'), false);
    if (!silent) { say('s-msg', ''); setBusy(false); disarm(); doPreview(); }
  }

  function renderSuratLang() {
    if (!sCtx) return;
    fillParts(); fillEvents(); fillTemplates(); rebuildFields(true);
  }

  function handleErr(e) {
    if (e && e.code === 'unauthorized') { logout(t('err_unauthorized')); return true; }
    say('app-msg', errText(e), 'err');
    return false;
  }

  function refresh() {
    if (state.refreshing) return;
    state.refreshing = true;
    $('btn-refresh').disabled = true;
    var dk = 'ottley.dash.' + (state.session && state.session.user ? state.session.user.email : '');
    if (!lastDash) { try { var c = JSON.parse(lsGet(dk) || 'null'); if (c && c.agenda) { lastDash = c; renderDash(c); } } catch (e) { /* abaikan */ } }
    say('app-msg', t('loading'));
    var msgs = [];
    Promise.all([
      api('ping').then(function (p) { lastPing = p; var pr = renderConn(p); if (pr) msgs = msgs.concat(pr); }),
      api('dashboard').then(function (d) { lastDash = d; renderDash(d); try { lsSet(dk, JSON.stringify(d)); } catch (e) { /* abaikan */ } })
    ])
      .then(function () { say('app-msg', msgs.join(' '), msgs.length ? 'err' : ''); })
      .catch(function (e) { handleErr(e); })
      .then(function () { state.refreshing = false; $('btn-refresh').disabled = false; });
  }

  // =====================  PAKET L: prioritas, peringatan, statistik, rekap, cari, pengaturan, bagikan  =====================
  var PRIOS = ['Penting', 'Sedang', 'Rendah'], PRANK = { Penting: 0, Sedang: 1, Rendah: 2 };
  function prioCls(p) { return p === 'Penting' ? ' p-hi' : p === 'Rendah' ? ' p-lo' : ''; }
  function prioSeg(id, val) {
    var box = $(id); if (!box) return;
    box.innerHTML = ''; box.setAttribute('data-v', PRANK[val] != null ? val : 'Sedang');
    PRIOS.forEach(function (p) {
      var b = el('button', 'pb pb-' + p + (p === box.getAttribute('data-v') ? ' on' : ''), t('prio_' + p)); b.type = 'button';
      b.addEventListener('click', function () {
        box.setAttribute('data-v', p);
        [].forEach.call(box.children, function (x) { x.classList.toggle('on', x === b); });
        box.dispatchEvent(new Event('change'));
      });
      box.appendChild(b);
    });
  }
  function prioGet(id) { var b = $(id); return (b && b.getAttribute('data-v')) || 'Sedang'; }
  function relabelPrio(id) { var b = $(id); if (!b) return; [].forEach.call(b.children, function (x, i) { x.textContent = t('prio_' + PRIOS[i]); }); }

  function dowIso(iso) { return DAYS[state.lang][wdOf(iso)]; }
  function dFull(iso) { var p = parseIso(iso); return dowIso(iso) + ', ' + p.d + ' ' + MONTHS[state.lang][p.m - 1] + ' ' + p.y; }
  function dShort(iso) { var p = parseIso(iso); return dowIso(iso).slice(0, 3) + ' ' + p.d + ' ' + MONTHS[state.lang][p.m - 1].slice(0, 3); }
  function hrs(min) { var h = Math.round(min / 6) / 10; return (state.lang === 'id' ? String(h).replace('.', ',') : String(h)) + ' ' + t('u_hour'); }
  function timeOf(it) { return it.allDay ? t('allday') : (it.start || '') + (it.end ? '–' + it.end : ''); }
  function goTab(name) { switchTab(name); }

  // ---------- peringatan bentrok & jeda makan (beranda) ----------
  var warnData = null, warnAt = 0, agHi = false;
  function agList(data) { return agHi ? data.agenda.filter(function (x) { return x.prio === 'Penting'; }) : data.agenda; }
  function loadWarn(force) {
    if (!force && Date.now() - warnAt < 30000) { renderWarn(); return; }
    warnAt = Date.now();
    api('bentrok', {}).then(function (r) { warnData = r; renderWarn(); }).catch(function () { /* peringatan opsional */ });
  }
  function renderWarn() {
    var box = $('warn-box'); if (!box) return;
    box.innerHTML = '';
    var r = warnData, rows = [];
    if (!r) { box.hidden = true; return; }
    r.conflicts.forEach(function (c) {
      rows.push({ txt: dShort(c.date) + ': ' + c.a.title + ' (' + c.a.start + ') ' + t('warn_clash') + ' ' + c.b.title + ' (' + c.b.start + ')' });
    });
    r.meals.forEach(function (m) {
      rows.push({ txt: dShort(m.date) + ': ' + t(m.meal === 'dinner' ? 'warn_dinner' : 'warn_lunch'), skip: m });
    });
    if (!rows.length) { box.hidden = true; return; }
    box.hidden = false;
    box.appendChild(el('b', 'warn-h', t('warn_title') + ' (' + rows.length + ')'));
    var open = box.getAttribute('data-open') === '1', max = open ? rows.length : 3;
    rows.slice(0, max).forEach(function (x) {
      var row = el('div', 'warn-r'); row.appendChild(el('span', '', x.txt));
      if (x.skip) {
        var b = el('button', 'btn ghost sm', t('warn_skip')); b.type = 'button';
        b.addEventListener('click', function () {
          b.disabled = true;
          api('bentrokSkip', { date: x.skip.date, meal: x.skip.meal }).then(function () { loadWarn(true); }).catch(function () { b.disabled = false; });
        });
        row.appendChild(b);
      }
      box.appendChild(row);
    });
    var foot = el('div', 'warn-f');
    if (rows.length > 3) {
      var mb = el('button', 'btn ghost sm', open ? t('warn_less') : t('warn_more', { n: rows.length - 3 })); mb.type = 'button';
      mb.addEventListener('click', function () { box.setAttribute('data-open', open ? '0' : '1'); renderWarn(); });
      foot.appendChild(mb);
    }
    if (r.meals.length) {
      var off = el('button', 'btn ghost sm', t('warn_off')); off.type = 'button';
      off.addEventListener('click', function () { api('bentrokSkip', { off: true }).then(function () { loadWarn(true); }); });
      foot.appendChild(off);
    }
    if (foot.childNodes.length) box.appendChild(foot);
  }

  // ---------- bagikan agenda (WhatsApp / salin / email) ----------
  var shRange = null, shData = null, shPicked = '';
  function shPresets() {
    var td = todayIso(), mon = mondayOf(td);
    return [['today', td, td, 'sh_today'], ['tomorrow', isoAdd(td, 1), isoAdd(td, 1), 'sh_tomorrow'], ['week', mon, isoAdd(mon, 6), 'sh_week'], ['nweek', isoAdd(mon, 7), isoAdd(mon, 13), 'sh_nweek']];
  }
  function shTitle(a, b) { return a === b ? t('sh_agenda') + ' ' + dFull(a) : t('sh_agenda') + ' ' + fmtShortIso(a) + ' – ' + fmtShortIso(b); }
  function shText(d, title) {
    var L = ['*' + title + '*', ''];
    var any = false;
    d.days.forEach(function (day) {
      if (!day.items.length) return;
      any = true;
      L.push('_' + dFull(day.date) + '_');
      day.items.forEach(function (it) {
        L.push('• ' + timeOf(it) + ' ' + it.title + (it.prio === 'Penting' ? ' ❗' : '') + (it.location && !/^https?:/.test(it.location) ? ' (' + it.location + ')' : ''));
      });
      L.push('');
    });
    if (!any) { L.push(t('sh_empty')); L.push(''); }
    if (d.tugasOpen && d.tugasOpen.length) {
      L.push('*To-do*');
      d.tugasOpen.slice(0, 15).forEach(function (x) { L.push('☐ ' + x.title + (x.prio === 'Penting' ? ' ❗' : '') + (x.due ? ' (' + t('td_due').toLowerCase() + ' ' + fmtShortIso(x.due) + ')' : '')); });
    }
    return L.join('\n').replace(/\n+$/, '');
  }
  function openShare(preset, from, to) {
    var box = $('sh-ranges'); box.innerHTML = '';
    var list = shPresets();
    if (from) list = [['custom', from, to, null]].concat(list);
    list.forEach(function (p) {
      var b = el('button', 'btn ghost sm', p[3] ? t(p[3]) : fmtRange(p[1], p[2])); b.type = 'button'; b.setAttribute('data-sp', p[0]);
      b.addEventListener('click', function () { pickShare(p); });
      box.appendChild(b);
    });
    $('shsheet').hidden = false; document.body.style.overflow = 'hidden';
    var first = list.filter(function (p) { return p[0] === preset; })[0] || list[0];
    pickShare(first);
  }
  function pickShare(p) {
    shPicked = p[0]; shRange = { from: p[1], to: p[2] }; shData = null;
    [].forEach.call($('sh-ranges').children, function (b) { b.classList.toggle('on', b.getAttribute('data-sp') === p[0]); });
    $('sh-text').value = t('loading'); say('shs-msg', '');
    api('rekap', { from: p[1], to: p[2] }).then(function (d) {
      if (!shRange || shRange.from !== p[1] || shRange.to !== p[2]) return;
      shData = d; $('sh-text').value = shText(d, shTitle(p[1], p[2]));
    }).catch(function (e) { $('sh-text').value = ''; say('shs-msg', errText(e), 'err'); });
  }
  function closeShare() { $('shsheet').hidden = true; shRange = null; syncScroll(); }
  function shWa() {
    var v = $('sh-text').value; if (!shData || !v) return;
    window.open('https://wa.me/?text=' + encodeURIComponent(v), '_blank', 'noopener');
  }
  function shCopy() { if (!shData) return; copyText($('sh-text').value, t('sh_copied'), 'shs-msg'); }
  function shMail() {
    if (!shRange || !shData) return;
    var b = $('sh-mail'); b.disabled = true; say('shs-msg', t('sh_sending'));
    api('bagikanEmail', { from: shRange.from, to: shRange.to, title: shTitle(shRange.from, shRange.to) })
      .then(function (r) { b.disabled = false; say('shs-msg', t('sh_sent', { to: r.to }), 'ok'); })
      .catch(function (e) { b.disabled = false; say('shs-msg', errText(e), 'err'); });
  }

  // ---------- grafik (SVG sederhana, ikut tema) ----------
  var SVGNS = 'http://www.w3.org/2000/svg';
  function sv(tag, attrs, text) {
    var e = document.createElementNS(SVGNS, tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (text != null) e.textContent = text;
    return e;
  }
  function niceMax(v) { var st = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000]; for (var i = 0; i < st.length; i++) if (st[i] * 4 >= v) return st[i] * 4; return Math.ceil(v / 4) * 4; }
  function chartBox(title, sub) {
    var c = el('section', 'chart'); c.appendChild(el('h3', 'chart-h', title)); if (sub) c.appendChild(el('p', 'tiny tight', sub)); return c;
  }
  function dayTick(d, n, i) {
    if (n <= 7) return dowIso(d.date).slice(0, 3);
    var p = parseIso(d.date); return (i % 5 === 0 || i === n - 1) ? String(p.d) : '';
  }
  // batang: nilai per hari
  function barChart(days, val, fmt, today) {
    var W = 600, H = 210, L = 34, R = 8, T = 18, B = 26, n = days.length, max = niceMax(Math.max.apply(null, days.map(val)));
    var s = sv('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'svg', role: 'img', 'aria-label': 'chart' });
    for (var g = 0; g <= 4; g++) {
      var y = T + (H - T - B) * (1 - g / 4);
      s.appendChild(sv('line', { x1: L, x2: W - R, y1: y, y2: y, class: 'grid' }));
      s.appendChild(sv('text', { x: L - 6, y: y + 3, class: 'ax', 'text-anchor': 'end' }, fmt(max * g / 4, true)));
    }
    var bw = (W - L - R) / n, pw = Math.min(bw * 0.62, 34), best = -1, bv = 0;
    days.forEach(function (d, i) { var v = val(d); if (v > bv) { bv = v; best = i; } });
    days.forEach(function (d, i) {
      var v = val(d), h = (H - T - B) * (v / max), x = L + bw * i + (bw - pw) / 2, y = H - B - h;
      var g2 = sv('g', { class: 'bar' + (d.date === today ? ' now' : '') });
      g2.appendChild(sv('title', {}, dShort(d.date) + ': ' + fmt(v)));
      if (v > 0) g2.appendChild(sv('rect', { x: x, y: y, width: pw, height: h, rx: Math.min(4, pw / 2), style: 'animation-delay:' + (i * 18) + 'ms' }));
      else g2.appendChild(sv('rect', { x: x, y: H - B - 2, width: pw, height: 2, rx: 1, class: 'zero' }));
      if (i === best && v > 0 && n > 7) g2.appendChild(sv('text', { x: x + pw / 2, y: y - 5, class: 'val', 'text-anchor': 'middle' }, fmt(v)));
      if (n <= 7 && v > 0) g2.appendChild(sv('text', { x: x + pw / 2, y: y - 5, class: 'val', 'text-anchor': 'middle' }, fmt(v)));
      s.appendChild(g2);
      var tk = dayTick(d, n, i);
      if (tk) s.appendChild(sv('text', { x: L + bw * i + bw / 2, y: H - 8, class: 'ax' + (d.date === today ? ' now' : ''), 'text-anchor': 'middle' }, tk));
    });
    return s;
  }
  // garis: beberapa seri
  function lineChart(days, series, today) {
    var W = 600, H = 210, L = 34, R = 12, T = 18, B = 26, n = days.length;
    var max = niceMax(Math.max.apply(null, [1].concat.apply([], series.map(function (s) { return days.map(s.val); }))));
    var s = sv('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'svg', role: 'img', 'aria-label': 'chart' });
    for (var g = 0; g <= 4; g++) {
      var y = T + (H - T - B) * (1 - g / 4);
      s.appendChild(sv('line', { x1: L, x2: W - R, y1: y, y2: y, class: 'grid' }));
      s.appendChild(sv('text', { x: L - 6, y: y + 3, class: 'ax', 'text-anchor': 'end' }, String(max * g / 4)));
    }
    var X = function (i) { return n === 1 ? (L + W - R) / 2 : L + (W - L - R) * i / (n - 1); }, Y = function (v) { return H - B - (H - T - B) * (v / max); };
    series.forEach(function (se, k) {
      var pts = days.map(function (d, i) { return X(i) + ',' + Y(se.val(d)); });
      if (k === 0) s.appendChild(sv('polygon', { points: X(0) + ',' + (H - B) + ' ' + pts.join(' ') + ' ' + X(n - 1) + ',' + (H - B), class: 'area a' + k }));
      s.appendChild(sv('polyline', { points: pts.join(' '), class: 'ln l' + k, fill: 'none' }));
      days.forEach(function (d, i) {
        var v = se.val(d);
        if (n <= 14 || v > 0 && (i % 3 === 0)) { var c = sv('circle', { cx: X(i), cy: Y(v), r: 3.2, class: 'dot l' + k }); c.appendChild(sv('title', {}, dShort(d.date) + ' · ' + se.name + ': ' + v)); s.appendChild(c); }
      });
    });
    days.forEach(function (d, i) { var tk = dayTick(d, n, i); if (tk) s.appendChild(sv('text', { x: X(i), y: H - 8, class: 'ax' + (d.date === today ? ' now' : ''), 'text-anchor': 'middle' }, tk)); });
    return s;
  }
  function legend(items) {
    var l = el('div', 'lg');
    items.forEach(function (x) { var i = el('span', 'lg-i'); i.appendChild(el('i', 'lg-d ' + x.cls)); i.appendChild(document.createTextNode(x.name)); l.appendChild(i); });
    return l;
  }
  function hbars(rows, fmtVal) {
    var box = el('div', 'hb'), max = Math.max.apply(null, [1].concat(rows.map(function (r) { return r.v; })));
    rows.forEach(function (r) {
      var row = el('div', 'hb-r'); row.appendChild(el('span', 'hb-l', r.label));
      var tr = el('span', 'hb-t'), f = el('i', 'hb-f ' + (r.cls || '')); f.style.width = Math.max(3, Math.round(100 * r.v / max)) + '%'; tr.appendChild(f); row.appendChild(tr);
      row.appendChild(el('b', 'hb-v', fmtVal ? fmtVal(r) : String(r.v))); box.appendChild(row);
    });
    return box;
  }
  function deltaChip(cur, prev) {
    var c = el('span', 'delta');
    if (!prev && !cur) { c.textContent = '–'; return c; }
    if (!prev) { c.textContent = t('st_new'); c.className += ' up'; return c; }
    var p = Math.round((cur - prev) / prev * 100);
    c.textContent = (p > 0 ? '▲ ' : p < 0 ? '▼ ' : '= ') + Math.abs(p) + '%'; c.className += p > 0 ? ' up' : p < 0 ? ' down' : '';
    return c;
  }
  function kpi(label, value, sub, delta) {
    var k = el('div', 'kpi'); k.appendChild(el('small', '', label)); k.appendChild(el('b', '', value));
    var f = el('div', 'kpi-f'); if (delta) f.appendChild(delta); if (sub) f.appendChild(el('span', '', sub)); k.appendChild(f); return k;
  }

  function perLabel(from, to, per) {
    if (per === 'month') { var p = parseIso(from); return MONTHS[state.lang][p.m - 1] + ' ' + p.y; }
    return fmtRange(from, to);
  }

  // ---------- tab Statistik ----------
  var stPer = 'week', stOff = 0, stData = null;
  function loadStat() {
    say('st-msg', t('loading'));
    api('statistik', { period: stPer, offset: stOff }).then(function (d) { stData = d; say('st-msg', ''); renderStat(); })
      .catch(function (e) { if (e && e.code === 'unauthorized') { logout(t('err_unauthorized')); return; } say('st-msg', errText(e), 'err'); });
  }
  // Kartu Beban: jam acara + perkiraan waktu di jalan per hari, hari padat, hari terlonggar, dan runtun hari tanpa jeda
  var LOAD_HEAVY = 480;
  function loadCard(d) {
    var c = chartBox(t('st_c_load'), t('st_c_load_sub')), days = d.days || [];
    var load = days.map(function (x) { return { date: x.date, m: x.minutes || 0, tv: x.travel || 0, n: x.count || 0 }; });
    var rows = load.filter(function (x) { return x.m + x.tv > 0; }).sort(function (a, b) { return (b.m + b.tv) - (a.m + a.tv); }).slice(0, 7);
    if (!rows.length) { c.appendChild(el('p', 'empty', t('st_none'))); return c; }
    c.appendChild(hbars(rows.map(function (x) { return { label: dShort(x.date), v: x.m + x.tv, cls: (x.m + x.tv) >= LOAD_HEAVY ? 'warn' : '', m: x.m, tv: x.tv }; }),
      function (r) { return hrs(r.m + r.tv) + (r.tv ? ' (' + t('st_incl_travel', { x: hrs(r.tv) }) + ')' : ''); }));
    var notes = el('div', 'st-notes');
    var tot = d.totals.travel || 0;
    if (tot) notes.appendChild(el('p', 'tiny', t('st_travel_tot', { x: hrs(tot) })));
    var heavy = load.filter(function (x) { return x.m + x.tv >= LOAD_HEAVY; });
    notes.appendChild(el('p', 'tiny', heavy.length ? t('st_heavy', { n: heavy.length, x: heavy.map(function (x) { return dShort(x.date); }).join(', ') }) : t('st_heavy_none')));
    var fut = load.filter(function (x) { return x.date >= d.today; });
    if (fut.length > 1) {
      var lo = fut.slice().sort(function (a, b) { return (a.m + a.tv) - (b.m + b.tv) || a.date.localeCompare(b.date); })[0];
      notes.appendChild(el('p', 'tiny', t('st_light', { d: dShort(lo.date), x: (lo.m + lo.tv) ? hrs(lo.m + lo.tv) : t('st_free') })));
    }
    var run = 0, best = 0; load.forEach(function (x) { run = x.n > 0 ? run + 1 : 0; if (run > best) best = run; });
    if (best >= 6) notes.appendChild(el('p', 'tiny', t('st_streak', { n: best })));
    c.appendChild(notes);
    return c;
  }
  function renderStat() {
    var box = $('st-body'); if (!box) return; box.innerHTML = '';
    var d = stData; if (!d) return;
    $('st-label').textContent = perLabel(d.from, d.to, d.period);
    var tot = d.totals, k = el('div', 'kpis');
    k.appendChild(kpi(t('st_events'), String(tot.events), t('st_vs_prev'), deltaChip(tot.events, d.prev.events)));
    k.appendChild(kpi(t('st_hours'), hrs(tot.minutes), t('st_vs_prev'), deltaChip(tot.minutes, d.prev.minutes)));
    k.appendChild(kpi(t('st_active'), tot.activeDays + '/' + tot.days, tot.busiest ? t('st_busiest') + ' ' + dShort(tot.busiest) : ''));
    k.appendChild(kpi(t('st_done'), String(tot.tugasDone), t('st_open', { n: d.tugas.open }) + (d.tugas.overdue ? ' · ' + t('st_late', { n: d.tugas.overdue }) : ''), deltaChip(tot.tugasDone, d.prev.tugasDone)));
    box.appendChild(k);
    var c1 = chartBox(t('st_c_hours'), t('st_c_hours_sub'));
    c1.appendChild(barChart(d.days, function (x) { return Math.round(x.minutes / 6) / 10; }, function (v, ax) { var s = String(Math.round(v * 10) / 10); if (state.lang === 'id') s = s.replace('.', ','); return ax ? s : s + ' ' + t('u_hour'); }, d.today));
    box.appendChild(c1);
    box.appendChild(loadCard(d));
    var c2 = chartBox(t('st_c_trend'), t('st_c_trend_sub'));
    c2.appendChild(lineChart(d.days, [{ name: t('st_events'), val: function (x) { return x.count; } }, { name: t('st_done'), val: function (x) { return x.done; } }], d.today));
    c2.appendChild(legend([{ cls: 'l0', name: t('st_events') }, { cls: 'l1', name: t('st_done') }]));
    box.appendChild(c2);
    var row = el('div', 'cols');
    var c3 = chartBox(t('st_c_kind'));
    if (!d.kinds.length) c3.appendChild(el('p', 'empty', t('st_none')));
    else c3.appendChild(hbars(d.kinds.map(function (x) { return { label: x.kind, v: x.count, minutes: x.minutes }; }), function (r) { return r.v + (r.minutes ? ' · ' + hrs(r.minutes) : ''); }));
    row.appendChild(c3);
    var c4 = chartBox(t('st_c_prio'));
    var ptot = d.prios.Penting + d.prios.Sedang + d.prios.Rendah;
    if (!ptot) c4.appendChild(el('p', 'empty', t('st_none')));
    else {
      var bar = el('div', 'stack');
      PRIOS.forEach(function (p) { if (!d.prios[p]) return; var s = el('i', 'pb-' + p); s.style.width = (100 * d.prios[p] / ptot) + '%'; s.title = t('prio_' + p) + ': ' + d.prios[p]; bar.appendChild(s); });
      c4.appendChild(bar);
      var lg = el('div', 'lg'); PRIOS.forEach(function (p) { var i = el('span', 'lg-i'); i.appendChild(el('i', 'lg-d pb-' + p)); i.appendChild(document.createTextNode(t('prio_' + p) + ' ' + d.prios[p])); lg.appendChild(i); });
      c4.appendChild(lg);
      if (d.tugas.penting) c4.appendChild(el('p', 'tiny', t('st_pen_open', { n: d.tugas.penting })));
    }
    row.appendChild(c4); box.appendChild(row);
  }

  // ---------- tab Rekap ----------
  var rkPer = 'week', rkOff = 0, rkData = null;
  function loadRekap() {
    say('rk-msg', t('loading'));
    api('rekap', { period: rkPer, offset: rkOff }).then(function (d) { rkData = d; rkData.per = rkPer; say('rk-msg', ''); renderRekap(); })
      .catch(function (e) { if (e && e.code === 'unauthorized') { logout(t('err_unauthorized')); return; } say('rk-msg', errText(e), 'err'); });
  }
  function rkList(d, into) {
    var any = false;
    d.days.forEach(function (day) {
      if (!day.items.length) return; any = true;
      var blk = el('div', 'rk-day'); blk.appendChild(el('h3', 'mini', dFull(day.date)));
      day.items.forEach(function (it) {
        var r = el('button', 'ev rk-ev' + prioCls(it.prio) + (it.status === 'Draf' ? ' draft' : ''));
        r.type = 'button'; r.appendChild(el('div', 'ev-time', timeOf(it)));
        var m = el('div', 'ev-main'); var tt = el('span', 'ev-title', it.title); m.appendChild(tt);
        if (it.prio === 'Penting') m.appendChild(el('span', 'ptag', t('prio_Penting')));
        if (it.location && !/^https?:/.test(it.location)) m.appendChild(el('div', 'ev-sub', it.location));
        r.appendChild(m); r.addEventListener('click', function () { openDetail(it); }); blk.appendChild(r);
      });
      into.appendChild(blk);
    });
    if (!any) into.appendChild(el('p', 'empty', t('rk_none')));
  }
  function renderRekap() {
    var box = $('rk-body'); if (!box) return; box.innerHTML = '';
    var d = rkData; if (!d) return;
    $('rk-label').textContent = perLabel(d.from, d.to, d.per);
    var tot = d.totals, k = el('div', 'kpis');
    k.appendChild(kpi(t('st_events'), String(tot.events), ''));
    k.appendChild(kpi(t('st_hours'), hrs(tot.minutes), ''));
    k.appendChild(kpi(t('st_active'), tot.activeDays + '/' + tot.days, ''));
    k.appendChild(kpi(t('st_done'), String(tot.tugasDone), ''));
    box.appendChild(k);
    var sec = el('section', 'block'); sec.appendChild(el('h2', '', t('rk_sched'))); rkList(d, sec); box.appendChild(sec);
    var s2 = el('section', 'block'); s2.appendChild(el('h2', '', t('rk_done') + ' (' + d.tugasDone.length + ')'));
    if (!d.tugasDone.length) s2.appendChild(el('p', 'empty', t('rk_none_done')));
    d.tugasDone.forEach(function (x) { s2.appendChild(el('div', 'rk-td done', '✓ ' + x.title)); });
    box.appendChild(s2);
    var s3 = el('section', 'block'); s3.appendChild(el('h2', '', t('rk_open') + ' (' + d.tugasOpen.length + ')'));
    if (!d.tugasOpen.length) s3.appendChild(el('p', 'empty', t('rk_none_open')));
    d.tugasOpen.forEach(function (x) {
      var r = el('div', 'rk-td' + prioCls(x.prio)); r.appendChild(document.createTextNode('☐ ' + x.title));
      if (x.prio === 'Penting') r.appendChild(el('span', 'ptag', t('prio_Penting')));
      if (x.due) r.appendChild(el('span', 'badge' + (x.late ? ' cx' : ''), t('td_due') + ' ' + fmtShortIso(x.due)));
      s3.appendChild(r);
    });
    box.appendChild(s3);
  }
  function rkRows() {
    var d = rkData, rows = [[t('x_date'), t('x_day'), t('x_start'), t('x_end'), t('x_title'), t('x_kind'), t('x_prio'), t('x_loc')]];
    d.days.forEach(function (day) { day.items.forEach(function (it) { rows.push([day.date, dowIso(day.date), it.allDay ? '' : it.start, it.allDay ? '' : it.end, it.title, it.kind || '', t('prio_' + (it.prio || 'Sedang')), it.location && !/^https?:/.test(it.location) ? it.location : '']); }); });
    rows.push([]); rows.push(['To-do', t('x_status'), '', '', t('x_title'), '', t('x_prio'), t('x_due')]);
    d.tugasDone.forEach(function (x) { rows.push(['', t('x_done'), '', '', x.title, '', t('prio_' + (x.prio || 'Sedang')), '']); });
    d.tugasOpen.forEach(function (x) { rows.push(['', t('x_open'), '', '', x.title, '', t('prio_' + (x.prio || 'Sedang')), x.due || '']); });
    return rows;
  }
  function crc32(bytes) {
    if (!crc32.t) { crc32.t = []; for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; crc32.t[n] = c >>> 0; } }
    var crc = -1; for (var i = 0; i < bytes.length; i++) crc = crc32.t[(crc ^ bytes[i]) & 255] ^ (crc >>> 8);
    return (crc ^ -1) >>> 0;
  }
  function zipStore(files, mime) {
    var parts = [], central = [], offset = 0, enc = new TextEncoder();
    files.forEach(function (f) {
      var nm = enc.encode(f.name), data = enc.encode(f.text), crc = crc32(data), sz = data.length;
      var h = new Uint8Array(30 + nm.length), v = new DataView(h.buffer);
      v.setUint32(0, 0x04034b50, true); v.setUint16(4, 20, true); v.setUint16(6, 0x0800, true); v.setUint16(12, 0x21, true);
      v.setUint32(14, crc, true); v.setUint32(18, sz, true); v.setUint32(22, sz, true); v.setUint16(26, nm.length, true); h.set(nm, 30);
      parts.push(h, data);
      var c = new Uint8Array(46 + nm.length), w = new DataView(c.buffer);
      w.setUint32(0, 0x02014b50, true); w.setUint16(4, 20, true); w.setUint16(6, 20, true); w.setUint16(8, 0x0800, true); w.setUint16(14, 0x21, true);
      w.setUint32(16, crc, true); w.setUint32(20, sz, true); w.setUint32(24, sz, true); w.setUint16(28, nm.length, true); w.setUint32(42, offset, true); c.set(nm, 46);
      central.push(c); offset += h.length + sz;
    });
    var cs = 0; central.forEach(function (c) { cs += c.length; });
    var end = new Uint8Array(22), e = new DataView(end.buffer);
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, cs, true); e.setUint32(16, offset, true);
    return new Blob(parts.concat(central, [end]), { type: mime });
  }
  function xmlEsc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, ''); }
  function colName(i) { return String.fromCharCode(65 + i); }
  function makeXlsx(rows, sheetName) {
    var sd = rows.map(function (r, ri) {
      return '<row r="' + (ri + 1) + '">' + r.map(function (v, ci) {
        if (v === '' || v == null) return '';
        return '<c r="' + colName(ci) + (ri + 1) + '" t="inlineStr"' + (ri === 0 ? ' s="1"' : '') + '><is><t xml:space="preserve">' + xmlEsc(v) + '</t></is></c>';
      }).join('') + '</row>';
    }).join('');
    var X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
    var widths = [12, 12, 8, 8, 44, 14, 10, 28];
    return zipStore([
      { name: '[Content_Types].xml', text: X + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>' },
      { name: '_rels/.rels', text: X + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>' },
      { name: 'xl/workbook.xml', text: X + '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="' + xmlEsc(sheetName || 'Rekap') + '" sheetId="1" r:id="rId1"/></sheets></workbook>' },
      { name: 'xl/_rels/workbook.xml.rels', text: X + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>' },
      { name: 'xl/styles.xml', text: X + '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs></styleSheet>' },
      { name: 'xl/worksheets/sheet1.xml', text: X + '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>' + widths.map(function (w, i) { return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>'; }).join('') + '</cols><sheetData>' + sd + '</sheetData></worksheet>' }
    ], 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  }
  function downloadBlob(blob, name) {
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); document.body.removeChild(a); }, 1500);
  }
  function rkXlsx() { if (!rkData) return; downloadBlob(makeXlsx(rkRows(), 'Rekap'), 'rekap-' + rkData.from + '_' + rkData.to + '.xlsx'); }
  function rkPdf() {
    if (!rkData) return;
    var pa = $('print-area'); pa.innerHTML = '';
    pa.appendChild(el('h1', '', 'Ottley Secretariat · ' + t('rk_title')));
    pa.appendChild(el('p', 'pr-sub', perLabel(rkData.from, rkData.to, rkData.per) + ' · ' + rkData.totals.events + ' ' + t('st_events').toLowerCase() + ' · ' + hrs(rkData.totals.minutes)));
    var tb = el('table', 'pr-t'), hd = el('tr');
    [t('x_date'), t('x_start'), t('x_title'), t('x_prio'), t('x_loc')].forEach(function (h) { hd.appendChild(el('th', '', h)); }); tb.appendChild(hd);
    rkData.days.forEach(function (day) { day.items.forEach(function (it) {
      var r = el('tr'); [dShort(day.date), it.allDay ? t('allday') : timeOf(it), it.title, t('prio_' + (it.prio || 'Sedang')), it.location && !/^https?:/.test(it.location) ? it.location : ''].forEach(function (v) { r.appendChild(el('td', '', v)); }); tb.appendChild(r);
    }); });
    pa.appendChild(tb);
    if (rkData.tugasOpen.length || rkData.tugasDone.length) {
      pa.appendChild(el('h2', '', 'To-do'));
      var ul = el('ul'); rkData.tugasDone.forEach(function (x) { ul.appendChild(el('li', '', '✓ ' + x.title)); }); rkData.tugasOpen.forEach(function (x) { ul.appendChild(el('li', '', '☐ ' + x.title + (x.due ? ' (' + t('td_due').toLowerCase() + ' ' + fmtShortIso(x.due) + ')' : ''))); }); pa.appendChild(ul);
    }
    pa.hidden = false;
    var done = function () { pa.hidden = true; window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    setTimeout(function () { window.print(); }, 80);
  }

  // ---------- tab Cari ----------
  var cariTimer = null, cariSeq = 0, cariData = null;
  function doCari() {
    var q = $('cari-in').value.trim();
    if (q.length < 2) { cariData = null; $('cari-body').innerHTML = ''; say('cari-msg', q ? t('cari_short') : ''); return; }
    var seq = ++cariSeq; say('cari-msg', t('loading'));
    api('cari', { q: q }).then(function (r) { if (seq !== cariSeq) return; cariData = r; say('cari-msg', ''); renderCari(); })
      .catch(function (e) { if (seq !== cariSeq) return; say('cari-msg', errText(e), 'err'); });
  }
  function cariSec(box, title, list, build) {
    if (!list || !list.length) return false;
    var s = el('section', 'block'); s.appendChild(el('h2', '', title + ' (' + list.length + ')'));
    list.forEach(function (x) { s.appendChild(build(x)); }); box.appendChild(s); return true;
  }
  function renderCari() {
    var box = $('cari-body'); box.innerHTML = ''; var r = cariData; if (!r) return;
    var any = false, td = todayIso();
    any = cariSec(box, t('cari_jadwal'), r.jadwal, function (x) {
      var b = el('button', 'ev rk-ev' + prioCls(x.prio) + (x.status === 'Batal' ? ' draft' : '')); b.type = 'button';
      b.appendChild(el('div', 'ev-time', x.date ? dShort(x.date) : '-'));
      var m = el('div', 'ev-main'); m.appendChild(el('span', 'ev-title', x.title));
      m.appendChild(el('div', 'ev-sub', [timeOf(x), x.status === 'Batal' ? t('st_Batal') : (x.date && x.date < td ? t('cari_past') : ''), x.location && !/^https?:/.test(x.location) ? x.location : ''].filter(Boolean).join(' · ')));
      b.appendChild(m); b.addEventListener('click', function () { openDetail(x); }); return b;
    }) || any;
    any = cariSec(box, 'To-do', r.tugas, function (x) {
      var b = el('button', 'ev rk-ev' + prioCls(x.prio) + (x.done ? ' draft' : '')); b.type = 'button';
      b.appendChild(el('div', 'ev-time', x.done ? '✓' : '☐'));
      var m = el('div', 'ev-main'); m.appendChild(el('span', 'ev-title', x.title)); m.appendChild(el('div', 'ev-sub', x.due ? t('td_due') + ' ' + fmtShortIso(x.due) : '')); b.appendChild(m);
      b.addEventListener('click', function () { goTab('todo'); }); return b;
    }) || any;
    any = cariSec(box, t('tab_kontak'), r.kontak, function (x) {
      var b = el('button', 'ev rk-ev'); b.type = 'button'; b.appendChild(el('div', 'ev-time', '☎'));
      var m = el('div', 'ev-main'); m.appendChild(el('span', 'ev-title', [x.title, x.front, x.name, x.back].filter(Boolean).join(' ') || x.name)); m.appendChild(el('div', 'ev-sub', [x.org, x.role, x.email, x.phone].filter(Boolean).join(' · '))); b.appendChild(m);
      b.addEventListener('click', function () { goTab('kontak'); }); return b;
    }) || any;
    any = cariSec(box, t('tab_catatan'), r.catatan, function (x) {
      var b = el('button', 'ev rk-ev'); b.type = 'button'; b.appendChild(el('div', 'ev-time', '✎'));
      var m = el('div', 'ev-main'); m.appendChild(el('span', 'ev-title', x.title || (x.body || '').slice(0, 60))); m.appendChild(el('div', 'ev-sub', (x.body || '').slice(0, 90))); b.appendChild(m);
      b.addEventListener('click', function () { goTab('catatan'); }); return b;
    }) || any;
    if (!any) box.appendChild(el('p', 'empty', t('cari_none')));
  }

  // ---------- tab Pengaturan + template ----------
  var atData = null, tplData = null, DAYCH = ['1', '2', '3', '4', '5', '6', '7'];
  function loadAtur() {
    loadBackup(); loadRecent();
    api('settingGet', {}).then(function (s) { atData = s; renderAtur(); }).catch(function (e) { say('at-msg', errText(e), 'err'); });
    loadTpl(renderTplList);
  }
  function loadTpl(cb) { api('templateList', {}).then(function (r) { tplData = r.items; if (cb) cb(); }).catch(function () { /* abaikan */ }); }
  var wgData = null;
  function renderWidget() {
    if (!wgData) return;
    $('wg-state').textContent = t(wgData.on ? 'wg_on' : 'wg_off');
    $('wg-urlbox').hidden = !wgData.on;
    $('wg-url').value = wgData.on ? (wgData.url || t('wg_nourl')) : '';
    $('wg-toggle').textContent = t(wgData.on ? 'wg_disable' : 'wg_enable');
  }
  function loadWidget() { api('widgetInfo', {}).then(function (r) { wgData = r; renderWidget(); }).catch(function () { /* abaikan */ }); }
  function setWidget(mode) {
    say('wg-msg', t('saving'));
    api('widgetSet', { mode: mode }).then(function (r) { wgData = r; renderWidget(); say('wg-msg', t('at_saved'), 'ok'); }).catch(function (e) { say('wg-msg', errText(e), 'err'); });
  }
  function renderAtur() {
    if (wgData) renderWidget(); else loadWidget();
    if (!atData) return;
    $('at-home').value = atData.home || ''; $('at-buf').value = atData.buffer == null ? 10 : atData.buffer;
    $('at-meal').checked = !!atData.mealWarn; $('at-rutin').checked = !!atData.rutin.on;
    var box = $('at-rows'); box.innerHTML = '';
    atData.rutin.items.forEach(function (x, i) {
      var r = el('div', 'at-row'); r.setAttribute('data-i', i);
      var on = document.createElement('input'); on.type = 'checkbox'; on.checked = x.on !== false; on.className = 'at-on'; on.setAttribute('aria-label', 'on');
      var tm = document.createElement('input'); tm.type = 'time'; tm.value = x.time; tm.className = 'at-time';
      var tx = document.createElement('input'); tx.type = 'text'; tx.maxLength = 60; tx.value = x.text; tx.className = 'at-text';
      var days = el('div', 'at-days'); (state.lang === 'id' ? ['S', 'S', 'R', 'K', 'J', 'S', 'M'] : ['M', 'T', 'W', 'T', 'F', 'S', 'S']).forEach(function (lbl, k) {
        var b = el('button', 'dchip' + (String(x.days || '1234567').indexOf(DAYCH[k]) >= 0 ? ' on' : ''), lbl); b.type = 'button'; b.setAttribute('data-d', DAYCH[k]);
        b.addEventListener('click', function () { b.classList.toggle('on'); }); days.appendChild(b);
      });
      var del = el('button', 'btn ghost sm', '✕'); del.type = 'button'; del.setAttribute('aria-label', t('k_del'));
      del.addEventListener('click', function () { atCollect(); atData.rutin.items.splice(i, 1); renderAtur(); });
      r.appendChild(on); r.appendChild(tm); r.appendChild(tx); r.appendChild(days); r.appendChild(del); box.appendChild(r);
    });
  }
  // ---------- cadangan, riwayat, unduh ----------
  function loadBackup() {
    api('backupInfo', {}).then(function (r) {
      var i = r.info;
      $('bk-info').textContent = i ? t('bk_last', { at: i.at, n: i.kept, a: r.stats.active, r: r.stats.rows }) : t('bk_never');
      var o = $('bk-open'); if (i && i.url) { o.href = i.url; o.hidden = false; } else o.hidden = true;
    }).catch(function () { /* abaikan */ });
  }
  function backupNow() {
    var b = $('bk-now'); b.disabled = true; say('bk-msg', t('bk_busy'));
    api('backupNow', {}).then(function (r) { b.disabled = false; say('bk-msg', t('bk_ok', { x: r.name }), 'ok'); loadBackup(); })
      .catch(function (e) { b.disabled = false; say('bk-msg', errText(e), 'err'); });
  }
  function csvCell(v) { v = String(v == null ? '' : v); return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
  function exportAll() {
    var b = $('bk-dl'); b.disabled = true; say('bk-msg', t('bk_dling'));
    api('exportAll', {}).then(function (r) {
      var files = [];
      Object.keys(r.tabs).forEach(function (n) { files.push({ name: n + '.csv', text: '\ufeff' + r.tabs[n].map(function (row) { return row.map(csvCell).join(','); }).join('\r\n') }); });
      files.push({ name: 'semua-data.json', text: JSON.stringify(r.tabs) });
      downloadBlob(zipStore(files, 'application/zip'), 'ottley-data-' + r.stamp + '.zip');
      b.disabled = false; say('bk-msg', t('bk_dled'), 'ok');
    }).catch(function (e) { b.disabled = false; say('bk-msg', errText(e), 'err'); });
  }
  function histRender(box, items, afterUndo) {
    box.innerHTML = ''; box.hidden = false;
    if (!items.length) { box.appendChild(el('p', 'empty', t('hist_none'))); return; }
    items.forEach(function (x) {
      var r = el('div', 'hist-r'), w = el('div', 'w');
      w.appendChild(el('b', '', x.action + (x.title ? ' · ' + x.title : '')));
      w.appendChild(el('div', 'tiny', x.at + (x.summary && x.summary !== x.action ? ' — ' + x.summary : '')));
      r.appendChild(w);
      if (x.canUndo && x.action !== 'Diurungkan') {
        var u = el('button', 'btn ghost sm', t('hist_undo')); u.type = 'button';
        u.addEventListener('click', function () {
          if (!window.confirm(t('hist_confirm'))) return;
          u.disabled = true;
          api('riwayatUndo', { logId: x.logId }).then(function () {
            homeStale = true; if (tab === 'jadwal') reloadJadwalView(true); else if (tab === 'home') { homeStale = false; refresh(); }
            if (afterUndo) afterUndo(); say('bk-msg', t('hist_done'), 'ok');
          }).catch(function (e) { u.disabled = false; if (e && e.code === 'unauthorized') logout(t('err_unauthorized')); else say('bk-msg', errText(e), 'err'); });
        });
        r.appendChild(u);
      }
      box.appendChild(r);
    });
  }
  function loadRecent() {
    api('riwayatList', {}).then(function (r) { histRender($('rw-list'), r.items, loadRecent); }).catch(function () { /* abaikan */ });
  }
  function atCollect() {
    if (!atData) return;
    atData.mealWarn = $('at-meal').checked; atData.rutin.on = $('at-rutin').checked;
    atData.rutin.items = [].map.call($('at-rows').children, function (r) {
      return { time: r.querySelector('.at-time').value, text: r.querySelector('.at-text').value.trim(), on: r.querySelector('.at-on').checked,
        days: [].filter.call(r.querySelectorAll('.dchip.on'), function () { return true; }).map(function (b) { return b.getAttribute('data-d'); }).join('') };
    });
  }
  function atSave() {
    atCollect();
    var b = $('at-save'); b.disabled = true; say('at-msg', t('saving'));
    api('settingSave', { mealWarn: atData.mealWarn, rutin: atData.rutin }).then(function (s) { b.disabled = false; atData = s; renderAtur(); warnAt = 0; say('at-msg', t('at_saved'), 'ok'); })
      .catch(function (e) { b.disabled = false; say('at-msg', errText(e), 'err'); });
  }
  function atAdd() {
    atCollect(); if (atData.rutin.items.length >= 8) { say('at-msg', t('at_max'), 'err'); return; }
    atData.rutin.items.push({ time: '15:00', text: '', on: true, days: '1234567' }); renderAtur();
  }
  function renderTplList() {
    var box = $('at-tpl'); if (!box) return; box.innerHTML = '';
    if (!tplData || !tplData.length) { box.appendChild(el('p', 'empty', t('tpl_none'))); return; }
    tplData.forEach(function (x) {
      var r = el('div', 'tpl-r'); var w = el('div', 'w'); w.appendChild(el('b', '', x.name));
      w.appendChild(el('small', '', [x.data.title, x.data.start ? x.data.start + (x.data.end ? '–' + x.data.end : '') : '', x.data.location].filter(Boolean).join(' · ')));
      var d = el('button', 'btn ghost sm', t('k_del')); d.type = 'button';
      d.addEventListener('click', function () {
        if (!window.confirm(t('tpl_del_confirm', { x: x.name }))) return; d.disabled = true;
        api('templateDelete', { id: x.id }).then(function (res) { tplData = res.items; renderTplList(); fillTplSelect(); }).catch(function (e) { d.disabled = false; say('at-msg', errText(e), 'err'); });
      });
      r.appendChild(w); r.appendChild(d); box.appendChild(r);
    });
  }
  // Template bawaan: siap pakai tanpa disimpan dulu. Tanggal diisi sendiri; jam, prioritas, pengingat, dan checklist sudah terisi.
  var TPL_BUILTIN = [
    { id: 'b:rehearsal', name: 'Grand Rehearsal MC', data: { title: 'Grand Rehearsal MC', start: '09:00', end: '12:00', prio: 'Penting', reminders: [1440, 180, 60],
      notes: 'Checklist:\n☐ Naskah MC final\n☐ Rundown acara terbaru\n☐ Kontak PIC acara\n☐ Busana & perlengkapan\n☐ Cek mic dan sound' } },
    { id: 'b:mc', name: 'Acara MC / Moderator (Hari-H)', data: { title: 'MC acara', start: '08:00', end: '12:00', prio: 'Penting', reminders: [1440, 180, 60, 10],
      notes: 'Checklist Hari-H:\n☐ Naskah + rundown dicetak\n☐ Busana siap\n☐ Tiba 1 jam lebih awal\n☐ Cek mic, sound, dan layar\n☐ Konfirmasi PIC acara' } },
    { id: 'b:amb', name: 'Kunjungan sekolah (Ambassador)', data: { title: 'Kunjungan sekolah', start: '08:00', end: '11:00', prio: 'Penting', reminders: [1440, 180, 60],
      notes: 'Checklist:\n☐ Surat tugas / izin\n☐ Materi presentasi\n☐ Perlengkapan (banner, brosur)\n☐ Konfirmasi PIC sekolah\n☐ Cek rute dan waktu tempuh' } },
    { id: 'b:koor', name: 'Rapat koordinasi (2 jam)', data: { title: 'Rapat koordinasi', start: '10:00', end: '12:00', prio: 'Sedang', reminders: [60, 10],
      notes: 'Agenda:\n☐ Pembukaan\n☐ Poin bahasan\n☐ Keputusan & tindak lanjut' } },
    { id: 'b:meet', name: 'Meeting 1 jam', data: { title: 'Meeting', start: '10:00', end: '11:00', prio: 'Sedang', reminders: [30, 10], notes: '' } },
    { id: 'b:online', name: 'Meeting online', data: { title: 'Meeting online', start: '14:00', end: '15:00', prio: 'Sedang', reminders: [30, 10], notes: 'Link meeting: ' } }
  ];
  function tplFind(id) { return TPL_BUILTIN.concat(tplData || []).filter(function (y) { return y.id === id; })[0]; }
  function fillTplSelect() {
    var sel = $('f-tpl'); if (!sel) return; sel.innerHTML = '';
    var o0 = el('option', '', t('tpl_none_opt')); o0.value = ''; sel.appendChild(o0);
    var g1 = document.createElement('optgroup'); g1.label = state.lang === 'en' ? 'Built-in' : 'Bawaan';
    TPL_BUILTIN.forEach(function (x) { var o = el('option', '', x.name); o.value = x.id; g1.appendChild(o); }); sel.appendChild(g1);
    if ((tplData || []).length) {
      var g2 = document.createElement('optgroup'); g2.label = state.lang === 'en' ? 'Mine' : 'Punya saya';
      tplData.forEach(function (x) { var o = el('option', '', x.name); o.value = x.id; g2.appendChild(o); }); sel.appendChild(g2);
    }
  }
  function ensureTpl() { if (tplData) fillTplSelect(); else loadTpl(fillTplSelect); }
  function applyTpl() {
    var id = $('f-tpl').value; if (!id) return;
    var x = tplFind(id); if (!x) return;
    var d = x.data;
    if (d.title && (!$('f-title').value.trim() || $('f-title').dataset.tpl === '1')) { $('f-title').value = d.title; $('f-title').dataset.tpl = '1'; }
    $('f-start').value = d.start || ''; $('f-end').value = d.end || '';
    $('f-loc').value = d.location || ''; $('f-maps').value = d.maps || ''; $('f-notes').value = d.notes || '';
    $('f-guests').value = (d.guests || []).join(', ');
    prioSeg('f-prio', d.prio || 'Sedang');
    [].forEach.call($('f-rem').querySelectorAll('input'), function (c) { c.checked = (d.reminders || []).indexOf(Number(c.value)) >= 0; });
    schedClash();
  }
  function saveTpl() {
    var f = readForm(); var name = window.prompt(t('tpl_prompt'), f.title || ''); if (!name || !name.trim()) return;
    var b = $('f-tplsave'); b.disabled = true;
    api('templateSave', { name: name.trim(), data: { title: f.title, start: f.start, end: f.end, location: f.location, maps: f.maps, notes: f.notes,
      guests: String(f.guests || '').split(/[\s,;]+/).filter(Boolean), reminders: f.reminders, prio: f.prio } })
      .then(function (r) { b.disabled = false; tplData = r.items; fillTplSelect(); say('jf-msg', t('tpl_saved'), 'ok'); })
      .catch(function (e) { b.disabled = false; say('jf-msg', errText(e), 'err'); });
  }
  function packUi() { var w = $('bf-packt-w'); if (w) w.hidden = !$('bf-pack').checked; }

  function renderPlusLang() {
    ['f-prio', 'mtf-prio', 'bf-prio', 'tdf-prio'].forEach(relabelPrio);
    renderWarn(); renderStat(); renderRekap(); renderCari(); if (atData && tab === 'atur') renderAtur(); renderTplList(); fillTplSelect(); fillTrMode(); persRender();
  }
  function bootPlus() {
    $('bk-now').addEventListener('click', backupNow); $('bk-dl').addEventListener('click', exportAll);
    $('ag-hi').addEventListener('change', function () { agHi = $('ag-hi').checked; renderDash(lastDash); });
    $('ag-share').addEventListener('click', function () { openShare('today'); });
    $('ag-say').addEventListener('click', agSay);
    $('sh-close').addEventListener('click', closeShare); $('sh-wa').addEventListener('click', shWa); $('sh-copy').addEventListener('click', shCopy); $('sh-mail').addEventListener('click', shMail);
    $('shsheet').addEventListener('click', function (e) { if (e.target === $('shsheet')) closeShare(); });
    document.querySelectorAll('[data-sper]').forEach(function (b) { b.addEventListener('click', function () {
      stPer = b.getAttribute('data-sper'); stOff = 0; document.querySelectorAll('[data-sper]').forEach(function (x) { x.classList.toggle('on', x === b); }); loadStat(); }); });
    $('st-prev').addEventListener('click', function () { stOff--; loadStat(); }); $('st-next').addEventListener('click', function () { stOff++; loadStat(); });
    document.querySelectorAll('[data-rper]').forEach(function (b) { b.addEventListener('click', function () {
      rkPer = b.getAttribute('data-rper'); rkOff = 0; document.querySelectorAll('[data-rper]').forEach(function (x) { x.classList.toggle('on', x === b); }); loadRekap(); }); });
    $('rk-prev').addEventListener('click', function () { rkOff--; loadRekap(); }); $('rk-next').addEventListener('click', function () { rkOff++; loadRekap(); });
    $('rk-share').addEventListener('click', function () { if (rkData) openShare('custom', rkData.from, rkData.to); });
    $('rk-xlsx').addEventListener('click', rkXlsx); $('rk-pdf').addEventListener('click', rkPdf);
    $('cari-in').addEventListener('input', function () { clearTimeout(cariTimer); cariTimer = setTimeout(doCari, 320); });
    $('at-save').addEventListener('click', atSave); $('at-add').addEventListener('click', atAdd);
    $('f-title').addEventListener('input', function () { delete $('f-title').dataset.tpl; });
    $('f-tpl').addEventListener('change', applyTpl); $('f-tplsave').addEventListener('click', saveTpl);
    $('bf-pack').addEventListener('change', packUi);
    $('f-prio').addEventListener('change', function () {
      // jadwal baru yang Penting: ingatkan lebih awal (1 jam sebelumnya), kecuali sudah diatur
      if (!formState || formState.id || prioGet('f-prio') !== 'Penting') return;
      [].forEach.call($('f-rem').querySelectorAll('input'), function (c) { if (c.value === '60') c.checked = true; });
    });
  }

  // =====================  JARVIS: suara + perintah (jalan di browser, tanpa API key)  =====================
  var JV = {
    id: {
      hello: 'Halo {n}, gw J.A.C.O.B. (Just A Clever Operating Brain). Mau ngapain? Ngomong atau ketik, misalnya "agenda besok".',
      help: 'Gw ngerti perintah kayak:\n• "agenda hari ini / besok / lusa / minggu ini / minggu depan"\n• "jadwal berikutnya"\n• "tambah meeting besok jam 3 di kampus"\n• "tambah to-do kirim proposal"\n• "to-do apa aja" · "ada bentrok?"\n• "cari proposal"\n• "statistik minggu ini" · "rekap"\n• "buka jadwal / meeting / to-do / kelas / surat / kontak / catatan"\n• "bagikan agenda besok" · "bacakan agenda besok"\n• "batalkan rapat staff besok" · "geser rapat staff jadi jam 4 sore" · "undur rapat staff 1 jam"\n• "sinkron kalender" · "mode gelap / terang" · "bahasa inggris"',
      none: 'Gw belum ngerti itu. Coba "bantuan" buat lihat perintah.',
      nomic: 'Browser ini belum mendukung suara. Ketik aja perintahnya.',
      micdeny: 'Izin mikrofon ditolak. Aktifkan lewat pengaturan browser, atau ketik aja.',
      listen: 'Mendengarkan...', nospeech: 'Gak kedengeran apa-apa. Coba lagi.',
      empty_day: 'Gak ada agenda {w}.', day_n: 'Agenda {w}: {n} jadwal.', next_none: 'Gak ada jadwal berikutnya.', next: 'Berikutnya {when}: {title}.',
      w_today: 'hari ini', w_tomorrow: 'besok', w_after: 'lusa', w_week: 'minggu ini', w_nweek: 'minggu depan', allday: 'seharian',
      form: 'Gw buka formnya. Cek dulu, lalu Simpan.', form_nodate: ' Tanggalnya belum kebaca.', form_notime: ' Jamnya belum kebaca.',
      td_added: 'To-do ditambah: {x}.', td_empty: 'Semua to-do beres.', td_n: '{n} to-do belum selesai{late}.', td_late: ', {n} terlambat', td_top: 'Teratas: {x}.',
      warn_none: 'Aman, gak ada bentrok atau hari tanpa jeda makan.', warn_n: '{c} bentrok, {m} hari tanpa jeda makan.',
      stat: 'Minggu ini: {e} jadwal, {h} jam, {d} to-do selesai.', stat_m: 'Bulan ini: {e} jadwal, {h} jam, {d} to-do selesai.',
      searching: 'Mencari "{q}"...', go: 'Membuka {x}.', share: 'Membuka menu bagikan.', sync: 'Sinkron: {a} dikirim ke Kalender, {b} masuk dari Kalender.', syncing: 'Menyinkron...',
      dark: 'Mode gelap.', light: 'Mode terang.', auto: 'Tema otomatis.', lang: 'Oke, bahasa diganti.', err: 'Gagal: {x}',
      inv_ask: 'Gw baca ini sebagai undangan.', inv_form: 'Gw baca ini sebagai undangan, formnya gw buka. Cek dulu, lalu Simpan.',
      title: 'J.A.C.O.B.', ph: 'Ngomong atau ketik perintah...', mic: 'Bicara', send: 'Kirim', mute: 'Suara balasan', thinking: 'Sebentar...',
      c1: 'Agenda hari ini', c2: 'Agenda besok', c3: 'Berikutnya', c4: 'Cek bentrok', c5: 'To-do', c6: 'Bantuan'
    },
    en: {
      hello: 'Hi {n}, I am J.A.C.O.B. (Just A Clever Operating Brain). What can I do? Speak or type, e.g. "agenda tomorrow".',
      help: 'I understand commands like:\n• "agenda today / tomorrow / this week / next week"\n• "what is next"\n• "add meeting tomorrow at 3 pm at campus"\n• "add to-do send proposal"\n• "my to-dos" · "any conflicts?"\n• "search proposal"\n• "statistics this week" · "recap"\n• "open schedule / meeting / to-do / classes / letters / contacts / notes"\n• "share tomorrow\'s agenda" · "read my agenda aloud"\n• "cancel the staff meeting tomorrow" · "move the staff meeting to 4 pm" · "push the staff meeting back 1 hour"\n• "sync calendar" · "dark / light mode" · "switch to Indonesian"',
      none: 'I did not get that. Try "help" to see commands.',
      nomic: 'This browser has no voice support. Just type the command.',
      micdeny: 'Microphone permission denied. Enable it in browser settings, or just type.',
      listen: 'Listening...', nospeech: 'Heard nothing. Try again.',
      empty_day: 'Nothing scheduled {w}.', day_n: 'Agenda {w}: {n} items.', next_none: 'Nothing coming up.', next: 'Next {when}: {title}.',
      w_today: 'today', w_tomorrow: 'tomorrow', w_after: 'the day after tomorrow', w_week: 'this week', w_nweek: 'next week', allday: 'all day',
      form: 'Opening the form. Check it, then Save.', form_nodate: ' I could not read the date.', form_notime: ' I could not read the time.',
      td_added: 'To-do added: {x}.', td_empty: 'All to-dos are done.', td_n: '{n} open to-dos{late}.', td_late: ', {n} overdue', td_top: 'Top: {x}.',
      warn_none: 'All clear: no conflicts or days without a meal break.', warn_n: '{c} conflicts, {m} days without a meal break.',
      stat: 'This week: {e} events, {h} hours, {d} to-dos done.', stat_m: 'This month: {e} events, {h} hours, {d} to-dos done.',
      searching: 'Searching "{q}"...', go: 'Opening {x}.', share: 'Opening share.', sync: 'Sync: {a} sent to Calendar, {b} pulled from Calendar.', syncing: 'Syncing...',
      dark: 'Dark mode.', light: 'Light mode.', auto: 'Automatic theme.', lang: 'Okay, language switched.', err: 'Failed: {x}',
      inv_ask: 'I read this as an invitation.', inv_form: 'I read this as an invitation and opened the form. Check it, then Save.',
      title: 'J.A.C.O.B.', ph: 'Speak or type a command...', mic: 'Speak', send: 'Send', mute: 'Spoken replies', thinking: 'One moment...',
      c1: 'Agenda today', c2: 'Agenda tomorrow', c3: 'Next up', c4: 'Check conflicts', c5: 'To-dos', c6: 'Help'
    }
  };
  function jt(k, v) { var s = (JV[state.lang] && JV[state.lang][k]) || JV.id[k] || k; if (v) Object.keys(v).forEach(function (x) { s = s.replace('{' + x + '}', v[x]); }); return s; }

  var SR = window.SpeechRecognition || window.webkitSpeechRecognition, jvRec = null, jvListening = false, jvVoice = true, jvOpen = false, jvGreeted = false;
  var JV_TABS = [
    [/\b(beranda|home|dashboard)\b/, 'home', 'Beranda'], [/\b(jadwal|schedule|calendar|kalender)\b/, 'jadwal', 'Jadwal'], [/\b(meeting|rapat)\b/, 'meeting', 'Meeting'],
    [/\b(to-?do|tugas|tasks?)\b/, 'todo', 'To-do'], [/\b(kelas|class(es)?)\b/, 'kelas', 'Kelas'], [/\b(ambassador|ambasador|ambass)\b/, 'amb', 'Student Ambassador'],
    [/\b(surat|letters?|email)\b/, 'surat', 'Surat'], [/\b(kontak|contacts?)\b/, 'kontak', 'Kontak'], [/\b(catatan|notes?)\b/, 'catatan', 'Catatan'],
    [/\b(statistik|statistics|stats)\b/, 'stat', 'Statistik'], [/\b(rekap|recap)\b/, 'rekap', 'Rekap'], [/\b(cari|search)\b/, 'cari', 'Cari'], [/\b(pengaturan|settings?)\b/, 'atur', 'Pengaturan']
  ];

  function jvBubble(text, who) {
    var log = $('jv-log'); if (!log) return;
    var b = el('div', 'jv-b ' + (who || 'bot')); b.textContent = text; log.appendChild(b); log.scrollTop = log.scrollHeight; return b;
  }
  function jvSpeak(text) {
    if (!jvVoice || !text) return;
    var clean = String(text).replace(/[•·\n]+/g, '. ').replace(/\s+/g, ' ');
    if (engineOn() && ttsClean(clean).length <= (voiceSrv.maxChars || 160)) { speakAny(clean); return; }
    if (!window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(clean), pv = pickVoice();
      if (pv) { u.voice = pv; u.lang = pv.lang; } else u.lang = state.lang === 'en' ? 'en-US' : 'id-ID';
      u.rate = pref.rate || 1;
      window.speechSynthesis.speak(u);
    } catch (e) { /* abaikan */ }
  }
  function jvReply(text, speak) { jvBubble(text, 'bot'); jvSpeak(speak == null ? text : speak); }
  function jvName() { var c = callName(); if (c) return c; var n = (state.session && state.session.name) || ''; return n.split(/\s+/)[0] || ''; }

  function jvPeriod(low) {
    var td = todayIso();
    if (/\b(minggu depan|next week|pekan depan)\b/.test(low)) { var m = isoAdd(mondayOf(td), 7); return { from: m, to: isoAdd(m, 6), w: 'w_nweek' }; }
    if (/\b(minggu ini|this week|pekan ini)\b/.test(low)) { var m2 = mondayOf(td); return { from: m2, to: isoAdd(m2, 6), w: 'w_week' }; }
    if (/\b(lusa|day after tomorrow)\b/.test(low)) return { from: isoAdd(td, 2), to: isoAdd(td, 2), w: 'w_after' };
    if (/\b(besok|tomorrow)\b/.test(low)) return { from: isoAdd(td, 1), to: isoAdd(td, 1), w: 'w_tomorrow' };
    if (/\b(hari ini|today|sekarang|now)\b/.test(low)) return { from: td, to: td, w: 'w_today' };
    return null;
  }
  function jvItemLine(day, it, multi) {
    var tm = it.allDay ? jt('allday') : (it.start || '') ;
    return (multi ? dShort(day.date) + ' ' : '') + tm + ' ' + it.title;
  }
  function jvAgenda(per) {
    jvBubble(jt('thinking'), 'bot');
    api('rekap', { from: per.from, to: per.to }).then(function (d) {
      jvDropThinking();
      var multi = per.from !== per.to, lines = [], n = 0;
      d.days.forEach(function (day) { day.items.forEach(function (it) { if (it.kind === 'PUIS') return; n++; lines.push('• ' + jvItemLine(day, it, multi)); }); });
      if (!n) { jvReply(jt('empty_day', { w: jt(per.w) })); return; }
      var head = jt('day_n', { w: jt(per.w), n: n });
      jvBubble(head + '\n' + lines.slice(0, 12).join('\n') + (lines.length > 12 ? '\n…' : ''), 'bot');
      jvSpeak(head + ' ' + lines.slice(0, 5).map(function (l) { return l.replace('• ', ''); }).join('. '));
    }).catch(jvFail);
  }

  // ---------- ubah jadwal lewat J.A.C.O.B.: batalkan, geser, undur/majukan ----------
  var JV_EDIT_STOP = /\b(jadwal|meeting|rapat|acara|event|kegiatan|agenda|appointment|schedule|yang|itu|nya|the|my|saya|gw|gue|aku|dong|tolong|please|a|an)\b/g;
  function jvEditSay(k, v) { jvReply(jt(k, v)); }
  // Cari jadwal aktif yang akan datang yang cocok dengan kalimat; cb(daftar)
  function jvFind(phrase, cb) {
    var today = jData ? jData.today : todayIso(), q = parseQuick(phrase, today);
    var words = String(q.title || phrase).toLowerCase().replace(JV_EDIT_STOP, ' ').replace(/[^a-z0-9À-ɏ ]+/g, ' ').split(/\s+/).filter(function (w) { return w.length > 1; });
    if (!words.length && !q.hasDate) { cb(null); return; }
    jvBubble(jt('thinking'), 'bot');
    api('jadwalList', { scope: 'upcoming' }).then(function (d) {
      jvDropThinking();
      var out = (d.items || []).filter(function (x) {
        if (x.error || x.status !== 'Aktif' || x.kind === 'PUIS' || x.kind === 'Kelas') return false;
        if (q.hasDate && x.date !== q.date) return false;
        if (q.hasTime && x.start !== q.start) return false;
        var hay = (x.title + ' ' + x.location).toLowerCase();
        return words.every(function (w) { return hay.indexOf(w) >= 0; });
      });
      cb(out.slice(0, 6), q);
    }).catch(jvFail);
  }
  function jvItemLabel(x) { return dShort(x.date) + ' ' + (x.allDay ? jt('allday') : x.start) + ' · ' + x.title; }
  function jvEditStart(kind, rest, sign) {
    var target = '', phrase = rest, pat = null, m;
    if (kind === 'move') {
      // pisah di kata sambung terakhir yang diikuti waktu/tanggal: "rapat staff besok jadi jam 4 sore"
      var re = /\s(?:jadi|menjadi|ke|to|become)\s+(?=(?:jam|pukul|besok|lusa|hari|senin|selasa|rabu|kamis|jumat|jum'at|sabtu|minggu|tgl|tanggal|\d|at|tomorrow|next|the day|monday|tuesday|wednesday|thursday|friday|saturday|sunday))/g, last = null;
      while ((m = re.exec(' ' + rest))) last = m;
      if (!last) { jvEditSay('ed_nomove'); return; }
      var full = ' ' + rest; phrase = full.slice(0, last.index).trim(); target = full.slice(last.index + last[0].length).trim();
      pat = { type: 'set', target: target };
    } else if (kind === 'shift') {
      m = /^(.+?)\s+(\d+(?:[.,]5)?)\s*(jam|menit|hours?|hrs?|minutes?|mins?)$/.exec(rest);
      if (!m) { jvEditSay('ed_nomove'); return; }
      var v = parseFloat(m[2].replace(',', '.')), mins = Math.round(v * (/^(jam|h)/i.test(m[3]) ? 60 : 1));
      phrase = m[1]; pat = { type: 'shift', mins: mins * (sign || 1) };
    }
    jvFind(phrase, function (list, q) {
      if (list === null) { jvEditSay('ed_what'); return; }
      if (!list.length) { jvEditSay('ed_none'); return; }
      var act = { kind: kind === 'cancel' ? 'cancel' : 'move', pat: pat };
      if (list.length === 1) { jvEditAsk(act, list[0]); return; }
      jvPending = { kind: 'pick', items: list, act: act };
      jvBubble(jt('ed_pick', { n: list.length }) + '\n' + list.map(function (x, i) { return (i + 1) + ') ' + jvItemLabel(x); }).join('\n'), 'bot');
    });
  }
  // Hitung tujuan geseran; kembalikan {date,start,end} atau {err}
  function jvMoveTarget(it, pat) {
    var today = jData ? jData.today : todayIso(), date = it.date, start = it.start, end = it.end;
    if (pat.type === 'shift') {
      if (it.allDay || !it.start) return { err: 'ed_allday' };
      var s0 = hmMin(it.start), e0 = it.end ? hmMin(it.end) : null, s1 = s0 + pat.mins, e1 = e0 == null ? null : e0 + pat.mins;
      if (s1 < 0 || s1 >= 1440 || (e1 != null && (e1 < 0 || e1 >= 1440))) return { err: 'ed_midnight' };
      start = pad2(Math.floor(s1 / 60)) + ':' + pad2(s1 % 60); end = e1 == null ? '' : pad2(Math.floor(e1 / 60)) + ':' + pad2(e1 % 60);
    } else {
      var q = parseQuick(pat.target, today);
      if (!q.hasDate && !q.hasTime) return { err: 'ed_nomove' };
      if (q.hasDate) date = q.date;
      if (q.hasTime) {
        start = q.start;
        end = q.end || (it.start && it.end ? hmAdd(q.start, hmMin(it.end) - hmMin(it.start)) : '');
        if (end && hmMin(end) <= hmMin(start)) end = ''; // durasi melewati tengah malam: kosongkan jam selesai
      } else if (it.allDay) { start = ''; end = ''; }
    }
    if (date === it.date && start === it.start && end === it.end) return { err: 'ed_nochange' };
    return { date: date, start: start, end: end };
  }
  function jvEditAsk(act, it) {
    if (act.kind === 'cancel') {
      jvPending = { kind: 'cancel', item: it };
      jvReply(jt('ed_cancel_ask', { t: it.title, d: dShort(it.date), s: it.allDay ? jt('allday') : it.start }));
      return;
    }
    var mv = jvMoveTarget(it, act.pat);
    if (mv.err) { jvEditSay(mv.err); return; }
    var go = function (clash) {
      jvPending = { kind: 'move', item: it, mv: mv };
      jvReply(jt('ed_move_ask', { t: it.title, d1: dShort(it.date), s1: it.allDay ? jt('allday') : it.start, d2: dShort(mv.date), s2: mv.start || jt('allday'), e: mv.end ? '–' + mv.end : '', c: clash }));
    };
    if (!mv.start) { go(''); return; }
    api('jadwalCheck', { date: mv.date, start: mv.start, end: mv.end, id: it.id }).then(function (r) {
      go(r.conflicts && r.conflicts.length ? jt('ed_clash', { x: r.conflicts.slice(0, 3).map(function (c) { return c.title + ' (' + c.start + (c.end ? '–' + c.end : '') + ')'; }).join('; ') }) : '');
    }).catch(function () { go(''); }); // pengecekan bentrok hanya peringatan
  }
  // true = jawaban untuk konfirmasi sudah ditangani; false = bukan jawaban, proses sebagai perintah baru
  function jvEditPending(pend, raw0) {
    var YES = /^(ya|iya|yes|y|ok|oke|gas|betul|yup|confirm|hapus|lanjut|simpan|save)( (dong|aja|gas))?$/, NO = /^(tidak|no|n|batal|cancel|jangan|nggak|ga|gak|ngga|engga|enggak)$/;
    if (pend.kind === 'pick') {
      var n = /^\d$/.test(raw0) ? +raw0 : 0;
      if (n >= 1 && n <= pend.items.length) { jvEditAsk(pend.act, pend.items[n - 1]); return true; }
      if (NO.test(raw0)) { jvEditSay('ed_cancelled_nothing'); return true; }
      return false;
    }
    if (NO.test(raw0)) { jvEditSay('ed_cancelled_nothing'); return true; }
    var it = pend.item;
    if (pend.kind === 'move' && /^(ubah|edit|form|buka form|change)$/.test(raw0)) {
      var patched = JSON.parse(JSON.stringify(it)); patched.date = pend.mv.date; patched.start = pend.mv.start; patched.end = pend.mv.end;
      switchTab('jadwal'); ensureJData(function () { openForm(patched); }); jvReply(jt('form')); closeJv(); return true;
    }
    if (!YES.test(raw0)) return false;
    var done = function (r) {
      homeStale = true; if (tab === 'home') { homeStale = false; refresh(); }
      if (jData) api('jadwalList', { scope: jScope }).then(function (d) { jData = d; if (tab === 'jadwal') renderJadwal(); }).catch(function () { /* abaikan */ });
      return r;
    };
    jvBubble(jt('thinking'), 'bot');
    if (pend.kind === 'cancel') {
      api('jadwalStatus', { id: it.id, status: 'Batal' }).then(function (r) { jvDropThinking(); done(r); jvReply(jt('ed_cancelled', { x: it.title }) + (r && r.syncError ? jt('sch_sync') : '')); }).catch(jvFail);
    } else {
      var item = JSON.parse(JSON.stringify(it)); item.date = pend.mv.date; item.start = pend.mv.start; item.end = pend.mv.end; item.status = 'Aktif';
      api('jadwalSave', { item: item, key: newKey() }).then(function (r) {
        jvDropThinking(); done(r);
        jvReply(jt('ed_moved', { t: it.title, d: dShort(pend.mv.date), s: pend.mv.start || jt('allday') }) + (it.series ? jt('ed_series') : '') + (r && r.syncError ? jt('sch_sync') : ''));
      }).catch(jvFail);
    }
    return true;
  }

  // ---------- bacakan agenda (satu kalimat ringkas, muat batas Jarvis) ----------
  function sayAgendaText(days, per) {
    var items = [];
    days.forEach(function (day) { day.items.forEach(function (it) { if (it.kind !== 'PUIS' && it.status !== 'Batal') items.push(it); }); });
    var w = jt(per.w), n = items.length;
    if (!n) return jt('say_none', { w: w });
    var limit = (voiceSrv && voiceSrv.maxChars) || 160, acc = jt('say_head', { w: w, n: n }), used = 0, i;
    for (i = 0; i < n; i++) {
      var x = items[i], ttl = x.title.length > 36 ? x.title.slice(0, 34).replace(/\s+\S*$/, '').replace(/\s+(dan|di|ke|untuk|yang|dengan|and|of|the|for|to)$/i, '') : x.title;
      var seg = x.allDay ? jt('say_allday', { x: ttl }) : jt('say_at', { t: x.start, x: ttl }), rest = n - i - 1;
      if ((acc + ' ' + seg + (rest ? ' ' + jt('say_more', { n: rest }) : '')).length > limit) break;
      acc += ' ' + seg; used++;
    }
    if (used < n) acc += ' ' + jt('say_more', { n: n - used });
    return acc;
  }
  // tombol "Bacakan" di Beranda
  function agSay() {
    var b = $('ag-say'); if (!b || b.disabled) return;
    b.disabled = true;
    var td = todayIso();
    api('rekap', { from: td, to: td }).then(function (d) {
      speakAny(sayAgendaText(d.days, { w: 'w_today' }), function (ok) { if (!ok) b.title = t('pr_test_fail'); });
    }).catch(function () { /* tombol saja: gagal tidak perlu pesan */ }).then(function () { b.disabled = false; });
  }
  function jvSayAgenda(per) {
    jvBubble(jt('thinking'), 'bot');
    api('rekap', { from: per.from, to: per.to }).then(function (d) {
      jvDropThinking();
      var txt = sayAgendaText(d.days, per);
      jvBubble(txt, 'bot'); speakAny(txt);
    }).catch(jvFail);
  }
  function jvDropThinking() { var log = $('jv-log'); if (!log) return; var l = log.lastChild; if (l && l.textContent === jt('thinking')) log.removeChild(l); }
  function jvFail(e) { jvDropThinking(); jvReply(jt('err', { x: errText(e) })); }

  function jvNext() {
    var data = lastDash; if (!data || !data.agenda) { jvReply(jt('next_none')); return; }
    var w = wibNow(), nowHm = ('0' + w.getHours()).slice(-2) + ':' + ('0' + w.getMinutes()).slice(-2), ty = data.today.replace(/-/g, ''), it = null;
    for (var i = 0; i < data.agenda.length; i++) {
      var x = data.agenda[i];
      if (x.status !== 'Aktif' || x.kind === 'PUIS') continue;
      if (x.ymd > ty || (x.ymd === ty && (x.allDay || (x.end || x.start) >= nowHm))) { it = x; break; }
    }
    if (!it) { jvReply(jt('next_none')); return; }
    jvReply(jt('next', { when: it.ymd === ty ? (it.allDay ? jt('allday') : it.start) : dayLabel(it.ymd) + (it.allDay ? '' : ' ' + it.start), title: it.title }));
  }
  function jvTodos() {
    api('tugasList', {}).then(function (d) {
      var open = d.items.filter(function (x) { return !x.done; }), td = d.today || todayIso();
      if (!open.length) { jvReply(jt('td_empty')); return; }
      open.sort(function (a, b) { var ra = PRANK[a.prio] != null ? PRANK[a.prio] : 1, rb = PRANK[b.prio] != null ? PRANK[b.prio] : 1; return ra - rb || String(a.due || '9999').localeCompare(String(b.due || '9999')); });
      var late = open.filter(function (x) { return x.due && x.due < td; }).length;
      var head = jt('td_n', { n: open.length, late: late ? jt('td_late', { n: late }) : '' });
      jvBubble(head + '\n' + open.slice(0, 6).map(function (x) { return '☐ ' + x.title + (x.prio === 'Penting' ? ' ❗' : ''); }).join('\n'), 'bot');
      jvSpeak(head + ' ' + jt('td_top', { x: open[0].title }));
    }).catch(jvFail);
  }
  function jvWarn() {
    api('bentrok', {}).then(function (r) {
      warnData = r; renderWarn();
      if (!r.conflicts.length && !r.meals.length) { jvReply(jt('warn_none')); return; }
      var lines = r.conflicts.slice(0, 4).map(function (c) { return '• ' + dShort(c.date) + ' ' + c.a.title + ' / ' + c.b.title; }).concat(r.meals.slice(0, 4).map(function (m) { return '• ' + dShort(m.date) + ' ' + t(m.meal === 'dinner' ? 'warn_dinner' : 'warn_lunch'); }));
      var head = jt('warn_n', { c: r.conflicts.length, m: r.meals.length });
      jvBubble(head + '\n' + lines.join('\n'), 'bot'); jvSpeak(head);
    }).catch(jvFail);
  }
  function jvStat(month) {
    api('statistik', { period: month ? 'month' : 'week', offset: 0 }).then(function (d) {
      var h = Math.round(d.totals.minutes / 6) / 10;
      jvReply(jt(month ? 'stat_m' : 'stat', { e: d.totals.events, h: state.lang === 'id' ? String(h).replace('.', ',') : h, d: d.totals.tugasDone }));
    }).catch(jvFail);
  }
  function jvTheme(mode) {
    for (var i = 0; i < 3 && themeMode() !== mode; i++) cycleTheme();
    jvReply(jt(mode === 'dark' ? 'dark' : mode === 'light' ? 'light' : 'auto'));
  }

  var jvPending = null;
  Object.assign(JV.id, {
    sch_ask: 'Simpan "{t}" · {d} {s}{e}{l}, pengingat {r}? Bilang "ya" buat simpan, "ubah" buat buka form, atau "batal".',
    ed_what: 'Jadwal yang mana? Sebut judulnya, mis. "batalkan rapat staff besok".', ed_none: 'Gak nemu jadwal yang cocok. Coba sebut judulnya lebih lengkap atau tanggalnya.',
    ed_pick: 'Ada {n} jadwal yang cocok. Yang mana? Ketik angkanya, atau "batal".', ed_cancel_ask: 'Batalkan "{t}" · {d} {s}? Bilang "ya" buat batalin, atau "jangan" kalau gak jadi.',
    ed_cancelled: 'Sudah dibatalkan: {x}. Bisa dipulihkan dari tab Jadwal > Dibatalkan.', ed_nomove: 'Mau digeser ke kapan? Contoh: "geser rapat staff jadi jam 4 sore" atau "undur rapat staff 1 jam".',
    ed_move_ask: 'Geser "{t}" dari {d1} {s1} ke {d2} {s2}{e}?{c} Bilang "ya" buat simpan, "ubah" buat buka form, atau "jangan".', ed_clash: ' Bentrok dengan: {x}.',
    ed_moved: 'Sudah digeser: {t}, sekarang {d} {s}.', ed_series: ' Ini hanya jadwal hari itu; jadwal lain di seri yang sama tidak berubah.', ed_allday: 'Jadwal seharian tidak bisa digeser jamnya. Sebut tanggal barunya, mis. "geser X jadi lusa".',
    ed_midnight: 'Geseran itu melewati tengah malam, jadi gw gak lakukan. Pakai form kalau memang mau pindah hari.', ed_nochange: 'Waktunya sama seperti sebelumnya, gak ada yang digeser.', ed_cancelled_nothing: 'Oke, tidak ada yang diubah.',
    say_none: 'Tidak ada agenda {w}.', say_head: 'Agenda {w}: {n} jadwal.', say_at: 'Jam {t}, {x}.', say_allday: 'Seharian, {x}.', say_more: 'Dan {n} lainnya.',
    sch_saved: 'Jadwal tersimpan: {x}.', sch_sync: ' Tapi sinkron kalender belum berhasil, cek di tab Jadwal.', sch_cancel: 'Dibatalkan, jadwal tidak disimpan.'
  });
  Object.assign(JV.en, {
    sch_ask: 'Save "{t}" · {d} {s}{e}{l}, reminder {r}? Say "yes" to save, "edit" to open the form, or "cancel".',
    ed_what: 'Which event? Say its title, e.g. "cancel the staff meeting tomorrow".', ed_none: 'I could not find a matching event. Try the full title or the date.',
    ed_pick: '{n} events match. Which one? Type the number, or "cancel".', ed_cancel_ask: 'Cancel "{t}" · {d} {s}? Say "yes" to cancel it, or "no" to keep it.',
    ed_cancelled: 'Cancelled: {x}. You can restore it from Schedule > Cancelled.', ed_nomove: 'Move it to when? E.g. "move the staff meeting to 4 pm" or "push the staff meeting back 1 hour".',
    ed_move_ask: 'Move "{t}" from {d1} {s1} to {d2} {s2}{e}?{c} Say "yes" to save, "edit" to open the form, or "no".', ed_clash: ' Clashes with: {x}.',
    ed_moved: 'Moved: {t}, now {d} {s}.', ed_series: ' Only that day changed; other events in the same series are untouched.', ed_allday: 'An all-day event has no time to shift. Give the new date, e.g. "move X to the day after tomorrow".',
    ed_midnight: 'That shift crosses midnight, so I did not do it. Use the form if you want to change the day.', ed_nochange: 'Same time as before, nothing moved.', ed_cancelled_nothing: 'OK, nothing changed.',
    say_none: 'Nothing scheduled {w}.', say_head: 'Agenda {w}: {n} items.', say_at: 'At {t}, {x}.', say_allday: 'All day, {x}.', say_more: 'And {n} more.',
    sch_saved: 'Event saved: {x}.', sch_sync: ' Calendar sync did not finish, check the Schedule tab.', sch_cancel: 'Cancelled, event not saved.'
  });
  function jvRun(raw) {
    var text = String(raw || '').trim(); if (!text) return;
    jvBubble(text, 'me'); $('jv-in').value = '';
    var raw0 = text.toLowerCase().replace(/[.,!?\s]+/g, ' ').trim();
    if (jvPending) {
      var pend = jvPending; jvPending = null;
      if (pend.kind === 'pick' || pend.kind === 'cancel' || pend.kind === 'move') {
        if (jvEditPending(pend, raw0)) return; // kalau bukan jawaban untuk konfirmasi, lanjut diproses sebagai perintah baru
      } else if (pend.kind === 'jadwal') {
        if (/^(ya|iya|yes|y|ok|oke|gas|simpan|save|confirm|betul|yup)( (simpan|dong|aja|gas|save))?$/.test(raw0)) {
          api('jadwalSave', { item: pend.item, key: newKey() }).then(function (r) {
            homeStale = true; if (tab === 'home') { homeStale = false; refresh(); }
            if (jData) api('jadwalList', { scope: jScope }).then(function (d) { jData = d; if (tab === 'jadwal') renderJadwal(); }).catch(function () { /* abaikan */ });
            jvReply(jt('sch_saved', { x: pend.item.title }) + (r && r.syncError ? jt('sch_sync') : ''));
          }).catch(jvFail); return;
        }
        if (/^(ubah|edit|ganti|form|buka form|change)$/.test(raw0)) {
          switchTab('jadwal'); ensureJData(function () { openForm(null, pend.item); }); jvReply(jt('form')); closeJv(); return;
        }
        if (/^(tidak|no|n|batal|cancel|jangan|nggak|ga|gak)$/.test(raw0)) { jvReply(jt('sch_cancel')); return; }
        // perintah lain: konfirmasi dibatalkan, lanjut diproses
      } else if (/^(ya|iya|yes|y|ok|oke|gas|simpan|save|confirm|betul|yup)$/.test(raw0)) {
        api('tugasSave', { key: newKey(), title: pend.title }).then(function (d) { tdData = d; renderTodo(); jvReply(jt('td_added', { x: pend.title })); }).catch(jvFail); return;
      }
      else if (/^(tidak|no|n|batal|cancel|jangan|nggak|ga|gak)$/.test(raw0)) { jvReply(state.lang === 'en' ? 'Cancelled, nothing saved.' : 'Dibatalkan, tidak ada yang disimpan.'); return; }
    }
    var invT = jData ? jData.today : todayIso(), inv = text.length > 40 ? parseInvite(text, invT) : null;
    if (text.length > 15 && (AMB_RE.test(text) || (inv && inv.school))) {
      var ar = parseAmb(text, invT);
      if ((ar.school || ar.purpose) && ar.hasDate) { jvReply(ambMsg(ar)); closeJv(); switchTab('amb'); setTimeout(function () { openBFrom(ar); }, 350); return; }
    }
    if (inv && inv.isInvite) { jvInvite(inv); return; }
    var low = ' ' + text.toLowerCase().replace(/[.,!?]+/g, ' ').replace(/^\s*(hey |hai |halo |hi |ok |oke )?(jarvis|jacob|j a c o b)\b[\s,]*/, '').replace(/\b(tolong|dong|deh|ya|please|bisa|can you|could you)\b/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
    var m, per;
    low = low.trim();
    if (!low || /^(halo|hai|hi|hello|hey|p|woi)$/.test(low)) { jvReply(jt('hello', { n: jvName() })); return; }
    if (/^(bantuan|help|bisa apa|apa saja|what can you do|commands?|perintah)/.test(low)) { jvReply(jt('help'), ''); return; }
    // batalkan / geser jadwal yang sudah ada (selalu minta konfirmasi dulu)
    if ((m = /^(batalkan|batalin|batal|hapus|hapuskan|cancel|delete|remove)\s+(.+)$/.exec(low))) { jvEditStart('cancel', m[2]); return; }
    if ((m = /^(geser|geserkan|pindah|pindahkan|reschedule|move|ubah jam|ganti jam|ubah waktu|ganti waktu)\s+(.+)$/.exec(low))) { jvEditStart('move', m[2]); return; }
    if ((m = /^(undur|mundurkan|majukan|delay|postpone|push back|advance|bring forward)\s+(.+)$/.exec(low))) { jvEditStart('shift', m[2], /^(majukan|advance|bring forward)/.test(m[1]) ? -1 : 1); return; }
    // bacakan agenda dengan suara
    if (/\b(bacakan|bacain|baca|read|bacaan)\b/.test(low) && /\b(agenda|jadwal|schedule)\b/.test(low)) { jvSayAgenda(jvPeriod(low) || { from: todayIso(), to: todayIso(), w: 'w_today' }); return; }
    // tambah to-do
    if ((m = /^(tambah|tambahkan|buat|bikin|catat|add|create|new)\s+(?:sebuah\s+)?(?:to-?do|tugas|task)\s*(?:untuk|buat|:)?\s*(.+)$/.exec(low))) {
      var title = m[2].replace(/^./, function (c) { return c.toUpperCase(); });
      jvPending = { kind: 'todo', title: title };
      jvReply(state.lang === 'en' ? 'Add to-do "' + title + '"? Say "yes" to save or "no" to cancel.' : 'Tambah to-do "' + title + '"? Bilang "ya" untuk simpan atau "batal".');
      return;
    }
    // tambah jadwal
    if ((m = /^(tambah|tambahkan|buat|bikin|jadwalkan|add|schedule|set up|set|new)\s+(?:sebuah\s+)?(jadwal|meeting|rapat|acara|event|appointment|schedule)?\s*(.+)$/.exec(low))) {
      jvSchedule(m[3], m[2] && /meeting|rapat/.test(m[2]) ? (/rapat/.test(m[2]) ? 'Rapat ' : 'Meeting ') : ''); return;
    }
    // cari
    if ((m = /^(cari|carikan|search|find|temukan|look for)\s+(.+)$/.exec(low))) {
      var q = m[2].replace(/^(tentang|soal|about|for)\s+/, '');
      jvReply(jt('searching', { q: q }), ''); closeJv(); switchTab('cari'); $('cari-in').value = q; doCari(); return;
    }
    // bagikan
    if (/\b(bagikan|share|kirim)\b/.test(low) && /\b(agenda|jadwal|schedule)\b/.test(low)) {
      per = jvPeriod(low); closeJv(); openShare(per ? (per.w === 'w_tomorrow' ? 'tomorrow' : per.w === 'w_week' ? 'week' : per.w === 'w_nweek' ? 'nweek' : 'today') : 'today'); jvReply(jt('share'), ''); return;
    }
    if (/\b(sinkron|sync|sinkronkan)\b/.test(low)) {
      jvBubble(jt('syncing'), 'bot');
      api('jadwalSyncNow', {}).then(function (r) { jvDropThinking(); jvReply(jt('sync', { a: r.push, b: r.pull })); }).catch(jvFail); return;
    }
    if (/\b(bentrok|bertabrakan|conflicts?|clash|jeda makan|meal break)\b/.test(low)) { jvWarn(); return; }
    if (/\b(berikutnya|selanjutnya|next|setelah ini|habis ini|what.?s next)\b/.test(low) && !/\b(minggu|week)\b/.test(low)) { jvNext(); return; }
    if (/\b(to-?do|tugas|tasks?)\b/.test(low) && !/\b(buka|open|go to|ke)\b/.test(low)) { jvTodos(); return; }
    if (/\b(agenda|jadwal|schedule|acara|ada apa|what.?s on|apa aja|what do i have)\b/.test(low) && (per = jvPeriod(low))) { jvAgenda(per); return; }
    if (/\b(agenda|jadwal|schedule|ada apa|what.?s on)\b/.test(low) && /\b(apa|what|ada|have)\b/.test(low)) { jvAgenda({ from: todayIso(), to: todayIso(), w: 'w_today' }); return; }
    if (/\b(statistik|statistics|stats|ringkasan)\b/.test(low) && /\b(minggu|bulan|week|month|ini|this)\b/.test(low)) { jvStat(/\b(bulan|month)\b/.test(low)); return; }
    // tema & bahasa
    if (/\b(mode gelap|dark|gelap)\b/.test(low)) { jvTheme('dark'); return; }
    if (/\b(mode terang|light|terang)\b/.test(low)) { jvTheme('light'); return; }
    if (/\b(otomatis|auto|automatic)\b/.test(low) && /\b(tema|theme|mode)\b/.test(low)) { jvTheme('auto'); return; }
    if (/\b(bahasa inggris|english|inggris|to english)\b/.test(low)) { setLang('en'); jvReply(jt('lang')); return; }
    if (/\b(bahasa indonesia|indonesian|indonesia)\b/.test(low)) { setLang('id'); jvReply(jt('lang')); return; }
    // buka tab
    if ((m = /^(buka|bukain|ke|go to|open|tampilkan|lihat|show|pergi ke|switch to)\s+(?:tab\s+|halaman\s+|section\s+)?(.+)$/.exec(low)) || JV_TABS.some(function (x) { return x[0].test(low) && low.split(' ').length <= 3; })) {
      var what = m ? m[2] : low;
      for (var i = 0; i < JV_TABS.length; i++) if (JV_TABS[i][0].test(what)) { jvReply(jt('go', { x: JV_TABS[i][2] }), ''); closeJv(); switchTab(JV_TABS[i][1]); return; }
    }
    // kalimat bebas yang jelas memuat tanggal + jam (mis. "besok jam 3 meeting di kampus") dianggap jadwal baru
    var qa = parseQuick(low, jData ? jData.today : todayIso());
    if (qa.hasDate && qa.hasTime && qa.title) { jvSchedule(text.replace(/^\s*(hey |hai |halo |hi |ok |oke )?(jarvis|jacob|j\.a\.c\.o\.b\.?)\b[\s,.]*/i, '').trim() || low, ''); return; }
    jvReply(jt('none'));
  }

  var JV_REM = /\b(?:ingetin|ingatkan|ingetkan|remind(?: me)?|reminder|pengingat)\s*(?:gw|saya|aku|me)?\s*(\d+(?:[.,]5)?)\s*(jam|hours?|hrs?|menit|minutes?|mins?|hari|days?)\s*(?:sebelum(?:nya)?|before|ahead)?/i;
  function jvInvite(r) {
    var reminders = (jData && jData.defaults && jData.defaults.length) ? jData.defaults.slice() : [30];
    var item = { title: r.title, date: r.date, start: r.start, end: r.end, location: r.location || '', maps: r.maps || '', notes: r.notes || '', guests: '', reminders: reminders, emailRem: [], travel: 0, status: 'Aktif', prio: 'Sedang' };
    if (r.hasDate && r.hasTime && r.title) {
      jvPending = { kind: 'jadwal', item: item };
      jvReply(jt('inv_ask') + '\n' + jt('sch_ask', { t: r.title, d: dShort(r.date), s: r.start, e: r.end ? '–' + r.end : '', l: r.location ? ' · ' + r.location : '', r: remLabel(reminders[0]) }));
      return;
    }
    var msg = jt('inv_form'); if (!r.hasDate) msg += jt('form_nodate'); if (!r.hasTime) msg += jt('form_notime');
    switchTab('jadwal');
    ensureJData(function () { openForm(null, { title: r.title, date: r.date, start: r.start, end: r.end, location: r.location, maps: r.maps, notes: r.notes }); });
    jvReply(msg); closeJv();
  }
  function jvSchedule(body, kindWord) {
    var rem = null;
    body = String(body).replace(JV_REM, function (_, n, u) {
      var v = parseFloat(String(n).replace(',', '.'));
      rem = Math.round(v * (/^(hari|day)/i.test(u) ? 1440 : /^(jam|h)/i.test(u) ? 60 : 1)); return ' ';
    }).replace(/[\s,]+$/, '');
    var today = jData ? jData.today : todayIso(), r = parseQuick(body, today), msg = jt('form');
    var ttl = (r.title || body); if (kindWord && !new RegExp('^' + kindWord.trim(), 'i').test(ttl)) ttl = kindWord + ttl;
    ttl = ttl.replace(/^./, function (c) { return c.toUpperCase(); });
    var reminders = rem != null ? [rem] : ((jData && jData.defaults && jData.defaults.length) ? jData.defaults.slice() : [30]);
    if (r.hasDate && r.hasTime && r.title) {
      var item = { title: ttl, date: r.date, start: r.start, end: r.end, location: r.location || '', maps: '', notes: '', guests: '', reminders: reminders, emailRem: [], travel: 0, status: 'Aktif', prio: 'Sedang' };
      jvPending = { kind: 'jadwal', item: item };
      jvReply(jt('sch_ask', { t: ttl, d: dShort(r.date), s: r.start, e: r.end ? '–' + r.end : '', l: r.location ? ' · ' + r.location : '', r: remLabel(reminders[0]) }));
      return;
    }
    if (!r.hasDate) msg += jt('form_nodate'); if (!r.hasTime) msg += jt('form_notime');
    switchTab('jadwal');
    ensureJData(function () { openForm(null, { title: ttl, date: r.date, start: r.start, end: r.end, location: r.location, reminders: rem != null ? [rem] : undefined }); });
    jvReply(msg); closeJv();
  }

  function jvMic() {
    if (!SR) { jvReply(jt('nomic'), ''); return; }
    if (jvListening && jvRec) { try { jvRec.stop(); } catch (e) { /* abaikan */ } return; }
    stopSpeech();
    jvRec = new SR(); jvRec.lang = state.lang === 'en' ? 'en-US' : 'id-ID'; jvRec.interimResults = true; jvRec.maxAlternatives = 1; jvRec.continuous = false;
    var finalText = '';
    jvRec.onstart = function () { jvListening = true; $('jv-mic').classList.add('on'); $('jv-in').placeholder = jt('listen'); };
    jvRec.onresult = function (ev) {
      var s = '', fin = '';
      for (var i = ev.resultIndex; i < ev.results.length; i++) { var tr = ev.results[i][0].transcript; if (ev.results[i].isFinal) fin += tr; else s += tr; }
      if (fin) finalText = fin; $('jv-in').value = fin || s;
    };
    jvRec.onerror = function (ev) {
      if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') jvReply(jt('micdeny'), '');
      else if (ev.error === 'no-speech') jvBubble(jt('nospeech'), 'bot');
    };
    jvRec.onend = function () {
      jvListening = false; $('jv-mic').classList.remove('on'); $('jv-in').placeholder = jt('ph');
      if (finalText) jvRun(finalText);
    };
    try { jvRec.start(); } catch (e) { jvListening = false; }
  }
  function openJv() {
    $('jv').hidden = false; jvOpen = true; document.body.style.overflow = 'hidden';
    if (!jvGreeted) { jvGreeted = true; jvBubble(jt('hello', { n: jvName() }), 'bot'); }
    setTimeout(function () { $('jv-in').focus(); }, 60);
  }
  function closeJv() {
    $('jv').hidden = true; jvOpen = false;
    stopSpeech();
    if (jvListening && jvRec) { try { jvRec.abort(); } catch (e) { /* abaikan */ } }
    syncScroll();
  }
  function jvChips() {
    var box = $('jv-chips'); if (!box) return; box.innerHTML = '';
    [['c1', 'agenda hari ini'], ['c2', 'agenda besok'], ['c3', 'berikutnya'], ['c4', 'bentrok'], ['c5', 'to-do apa aja'], ['c6', 'bantuan']].forEach(function (c) {
      var b = el('button', 'btn ghost sm', jt(c[0])); b.type = 'button'; b.addEventListener('click', function () { jvRun(c[1]); }); box.appendChild(b);
    });
    $('jv-title').textContent = jt('title'); $('jv-in').placeholder = jt('ph'); $('jv-mic').setAttribute('aria-label', jt('mic')); $('jv-send').setAttribute('aria-label', jt('send')); $('jv-voice-l').textContent = jt('mute');
  }
  function bootJarvis() {
    jvVoice = lsGet('ottley.jv.voice') !== '0';
    $('jv-voice').checked = jvVoice;
    $('jv-fab').addEventListener('click', openJv);
    $('jv-close').addEventListener('click', closeJv);
    $('jv').addEventListener('click', function (e) { if (e.target === $('jv')) closeJv(); });
    $('jv-form').addEventListener('submit', function (e) { e.preventDefault(); jvRun($('jv-in').value); });
    $('jv-mic').addEventListener('click', jvMic);
    if (!SR) $('jv-mic').classList.add('off');
    $('jv-voice').addEventListener('change', function () { jvVoice = $('jv-voice').checked; lsSet('ottley.jv.voice', jvVoice ? '1' : '0'); if (!jvVoice) stopSpeech(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && jvOpen) closeJv(); });
    jvChips();
  }

  // ---------- mulai ----------
  function boot() {
    var saved = lsGet(KEY_LANG);
    state.lang = saved === 'en' ? 'en' : 'id';
    prefLoad(); prefApply();

    bootPlus();
    persInit(); welcomeInit();
    bootJarvis();
    $('btn-theme').addEventListener('click', cycleTheme);
    applyThemeUi();
    $('btn-lang').addEventListener('click', function () { setLang(state.lang === 'id' ? 'en' : 'id'); });
    $('btn-refresh').addEventListener('click', function () { if (tab === 'jadwal') reloadJadwalView(true); else if (tab === 'kelas') { kData = null; loadKelas(); } else if (tab === 'amb') { aData = null; loadAmb(); } else if (tab === 'meeting') { mData = null; loadMeeting(); } else if (tab === 'todo') { tdData = null; loadTodo(); } else if (tab === 'kontak') { loadKontak(true); } else if (tab === 'catatan') loadCatatan(); else refresh(); });
    document.querySelectorAll('.tab').forEach(function (b) { b.addEventListener('click', function () { switchTab(b.getAttribute('data-tab')); }); });
    document.querySelectorAll('.seg-b').forEach(function (b) {
      b.addEventListener('click', function () {
        jScope = b.getAttribute('data-scope');
        document.querySelectorAll('.seg-b').forEach(function (x) { x.classList.toggle('on', x === b); });
        loadJadwal();
      });
    });
    $('s-lang').addEventListener('change', function () {
      fillTemplates();
      var tp = currentTpl();
      if (tp && sDirty) say('s-msg', t('s_tpl_dirty'), 'err'); else if (tp) applyTemplate(); else say('s-msg', '');
      rebuildFields(true); schedPreview();
    });
    $('s-tpl').addEventListener('change', function () { if ($('s-tpl').value) applyTemplate(); else schedPreview(); });
    $('s-part').addEventListener('change', schedPreview);
    $('s-ev').addEventListener('change', function () {
      var opt = $('s-ev').options[$('s-ev').selectedIndex], m = opt ? opt.getAttribute('data-maps') : '';
      if (!$('s-maps').value.trim() || $('s-maps').value === sMapsAuto) { $('s-maps').value = m || ''; sMapsAuto = m || ''; }
      rebuildFields(); schedPreview();
    });
    ['s-to', 's-cc', 's-nama', 's-card', 's-maps'].forEach(function (id) { $(id).addEventListener('input', schedPreview); });
    ['s-subject', 's-body'].forEach(function (id) { $(id).addEventListener('input', function () { sDirty = true; rebuildFields(); schedPreview(); }); });
    $('s-files').addEventListener('input', schedFiles);
    $('s-send').addEventListener('click', function () { doSend(false); });
    $('s-test').addEventListener('click', function () { doSend(true); });
    $('s-new').addEventListener('click', function () { resetSurat(false); });
    $('s-write').addEventListener('click', showCompose);
    $('k-add').addEventListener('click', function () { openKForm(); });
    $('k-sem').addEventListener('click', function () { openSem('close'); });
    $('sem-t-close').addEventListener('click', function () { semTab('close'); }); $('sem-t-arc').addEventListener('click', function () { semTab('arc'); });
    $('sem-do').addEventListener('click', doSemClose); $('sem-new').addEventListener('click', function () { closeSem(); openKForm(); });
    ['sem-x1', 'sem-x2', 'sem-x3'].forEach(function (id) { $(id).addEventListener('click', closeSem); });
    $('c-add').addEventListener('click', function () { openCt(null); });
    $('c-q').addEventListener('input', renderKontak);
    $('ctf').addEventListener('submit', submitCt);
    $('ctf-cancel').addEventListener('click', closeCt);
    ['ctf-name', 'ctf-title-sel', 'ctf-front', 'ctf-back'].forEach(function (id) { $(id).addEventListener('input', ctPreview); $(id).addEventListener('change', ctPreview); });
    $('s-contacts').addEventListener('click', openPk);
    $('pk-close').addEventListener('click', closePk);
    $('pk-q').addEventListener('input', renderPk);
    $('pk-to').addEventListener('click', function () { usePk('s-to'); });
    $('pk-cc').addEventListener('click', function () { usePk('s-cc'); });
    $('s-sched').addEventListener('change', onSchedToggle);
    $('td-add').addEventListener('click', function () { openTd(null); });
    $('td-quick').addEventListener('submit', quickTd);
    $('tdf').addEventListener('submit', submitTd);
    $('tdf-cancel').addEventListener('click', closeTd);
    ['tdf-time', 'tdf-plan', 'tdf-due'].forEach(function (id) { $(id).addEventListener('input', tdTimeUi); $(id).addEventListener('change', tdTimeUi); });
    document.querySelectorAll('[data-tscope]').forEach(function (b) { b.addEventListener('click', function () {
      tdScope = b.getAttribute('data-tscope'); document.querySelectorAll('[data-tscope]').forEach(function (x) { x.classList.toggle('on', x === b); }); renderTodo(); }); });
    $('m-add').addEventListener('click', function () { openMt(null); });
    $('mtf').addEventListener('submit', submitMt);
    $('mtf-cancel').addEventListener('click', closeMt);
    $('mtf-addp').addEventListener('click', function () { var cur = readMtPeople(); cur.push({ name: '', email: '' }); renderMtPeople(cur); mtRefresh(); });
    $('mtf-event').addEventListener('input', mtRefresh);
    document.querySelectorAll('.seg-m').forEach(function (b) { b.addEventListener('click', function () { mMode = b.getAttribute('data-mmode'); mtRefresh(); }); });
    document.querySelectorAll('[data-mscope]').forEach(function (b) { b.addEventListener('click', function () {
      mScope = b.getAttribute('data-mscope'); document.querySelectorAll('[data-mscope]').forEach(function (x) { x.classList.toggle('on', x === b); }); mData = null; renderMeeting(); loadMeeting(); }); });
    $('qa').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var txt = $('qa-in').value.trim();
      if (!txt) { say('qa-msg', t('qa_empty'), 'err'); return; }
      var today = jData ? jData.today : todayIso(), inv = parseInvite(txt, today), r = inv.isInvite ? inv : parseQuick(txt, today), got = [];
      if (r.hasDate) got.push(t('qa_date') + ' ' + r.date);
      if (r.hasTime) got.push(t('qa_time') + ' ' + r.start + '\u2013' + r.end);
      if (r.location) got.push(t('qa_loc') + ' ' + r.location);
      var warn = [];
      if (!r.hasDate) warn.push(t('qa_nodate'));
      if (!r.hasTime) warn.push(t('qa_notime'));
      say('qa-msg', warn.length ? warn.join('; ') : t('qa_read', { x: got.join(', ') }), warn.length ? 'warn' : '');
      openForm(null, inv.isInvite ? { title: r.title || txt, date: r.date, start: r.start, end: r.end, location: r.location, maps: r.maps, notes: r.notes } : { title: r.title || txt, date: r.date, start: r.start, end: r.end, location: r.location });
      $('qa-in').value = '';
    });
    $('s-rsvp').addEventListener('change', onRsvpToggle);
    $('k-libur').addEventListener('click', openLibur);
    $('ucf').addEventListener('submit', submitUc);
    $('ucf-cancel').addEventListener('click', closeUc);
    $('lf-addr').addEventListener('click', function () { var l = lfRanges(); l.push({ from: '', to: '' }); renderLfRanges(l); });
    $('l-close').addEventListener('click', closeLibur);
    $('lf').addEventListener('submit', saveLibur);
    $('lf-reset').addEventListener('click', resetLf);
    $('l-check').addEventListener('click', checkClash);
    $('atf').addEventListener('submit', function (ev) { ev.preventDefault(); saveAtt($('atf-status').value); });
    $('atf-clear').addEventListener('click', function () { saveAtt(''); });
    $('atf-cancel').addEventListener('click', closeAtt);
    $('a-add').addEventListener('click', function () { openB(null); });
    $('ba').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var txt = $('ba-in').value.trim(); if (!txt) { say('ba-msg', t('qa_empty'), 'err'); return; }
      var r = parseAmb(txt, jData ? jData.today : todayIso());
      openBFrom(r); say('ba-msg', ambMsg(r), (r.school && r.hasDate && r.hasTime) ? '' : 'warn'); $('ba-in').value = '';
    });
    $('bf').addEventListener('submit', submitB);
    $('mc-add').addEventListener('click', function () { openMc(null); });
    $('mcf').addEventListener('submit', submitMc); $('mcf-cancel').addEventListener('click', closeMc);
    document.querySelectorAll('[data-addmc]').forEach(function (b) { b.addEventListener('click', function () {
      if (!mcForm) return; readMcRows(); var k = b.getAttribute('data-addmc');
      if (mcForm[k].length >= 10) return;
      mcForm[k].push({ date: '', start: '', end: '', location: '', maps: '' }); renderMcRows(k); mcInfo();
    }); });
    ['mcf-acara', 'mcf-latihan', 'mcf-gr'].forEach(function (id) { $(id).addEventListener('input', mcInfo); });
    document.querySelectorAll('[data-mcscope]').forEach(function (b) { b.addEventListener('click', function () {
      mcScope = b.getAttribute('data-mcscope'); mcData = null;
      document.querySelectorAll('[data-mcscope]').forEach(function (x) { x.classList.toggle('on', x === b); });
      loadMc();
    }); });
    $('bf-cancel').addEventListener('click', closeB);
    $('bf-addp').addEventListener('click', function () { readPartners(); bForm.partners.push({ name: '', phone: '' }); renderPartners(); });
    ['bf-school', 'bf-city', 'bf-from', 'bf-to', 'bf-type'].forEach(function (id) { $(id).addEventListener('input', bRefresh); $(id).addEventListener('change', bRefresh); });
    $('bf-type').addEventListener('change', function () { bTypeManual = true; bRefresh(); });
    $('bf-pack').addEventListener('change', bRefresh);
    $('bf-purpose-sel').addEventListener('change', function () { var o = $('bf-purpose-sel').value === '__other'; $('bf-purpose').hidden = !o; if (o) $('bf-purpose').focus(); bRefresh(); });
    document.querySelectorAll('[data-ascope]').forEach(function (b) { b.addEventListener('click', function () {
      aScope = b.getAttribute('data-ascope'); aData = null;
      document.querySelectorAll('[data-ascope]').forEach(function (x) { x.classList.toggle('on', x === b); });
      loadAmb();
    }); });
    $('kf').addEventListener('submit', submitK);
    $('kf-cancel').addEventListener('click', closeKForm);
    $('kf-addslot').addEventListener('click', function () { readSlots(); var l = kForm.slots[kForm.slots.length - 1] || {}; kForm.slots.push({ wd: ((l.wd == null ? 1 : l.wd) + 2) % 7, start: '', end: '' }); renderSlots(); kRecalc(); });
    $('kf-slots').addEventListener('input', function () { kRecalc(true); });
    $('kf-slots').addEventListener('change', function () { kRecalc(true); });
    $('kf-from').addEventListener('change', function () { kRecalc(); });
    $('kf-to').addEventListener('change', function () { kRecalc(); });
    $('mf').addEventListener('submit', submitMakeup);
    $('mf-cancel').addEventListener('click', closeMakeup);
    $('mf-moved').addEventListener('change', toggleMfDate);
    $('mf-copy').addEventListener('click', copyMf);
    document.querySelectorAll('.vb').forEach(function (b) { b.addEventListener('click', function () { setView(b.getAttribute('data-view')); }); });
    $('cal-prev').addEventListener('click', function () { calAnchor = calStep(-1); loadCal(); });
    $('cal-next').addEventListener('click', function () { calAnchor = calStep(1); loadCal(); });
    $('cal-today').addEventListener('click', function () { calAnchor = todayIso(); loadCal(); });
    ['f-date', 'f-start', 'f-end'].forEach(function (id) { $(id).addEventListener('input', schedClash); $(id).addEventListener('change', schedClash); });
    ['f-date', 'f-end'].forEach(function (id) { $(id).addEventListener('change', loadFree); });
    $('f-remstrong').addEventListener('click', function () {
      [].forEach.call($('f-rem').querySelectorAll('input'), function (c) { c.checked = [60, 10, 0].indexOf(Number(c.value)) >= 0; });
      var have = [].map.call($('f-rem').querySelectorAll('input'), function (c) { return Number(c.value); });
      [60, 10, 0].forEach(function (m) {
        if (have.indexOf(m) >= 0) return;
        var lb = el('label', 'chip-c'), cb = document.createElement('input'); cb.type = 'checkbox'; cb.value = String(m); cb.checked = true;
        lb.appendChild(cb); lb.appendChild(document.createTextNode(remLabel(m))); $('f-rem').appendChild(lb);
      });
    });
    $('wg-toggle').addEventListener('click', function () { setWidget(wgData && wgData.on ? 'off' : 'on'); });
    $('wg-renew').addEventListener('click', function () { if (window.confirm(t('wg_renew_confirm'))) setWidget('renew'); });
    $('wg-copy').addEventListener('click', function () {
      var v = $('wg-url').value; if (!v || !wgData || !wgData.url) return;
      var done = function () { say('wg-msg', t('wg_copied'), 'ok'); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(done, function () { $('wg-url').select(); });
      else { $('wg-url').select(); try { document.execCommand('copy'); done(); } catch (e) { /* abaikan */ } }
    });
    $('f-trcalc').addEventListener('click', calcTravel);
    $('tdf-slots').addEventListener('click', tdSuggest);
    $('at-trv-save').addEventListener('click', function () {
      var b = $('at-trv-save'); b.disabled = true; say('at-trv-msg', t('saving'));
      api('settingSave', { home: $('at-home').value.trim(), buffer: $('at-buf').value === '' ? undefined : Number($('at-buf').value) })
        .then(function (s) { b.disabled = false; if (atData) { atData.home = s.home; atData.buffer = s.buffer; } say('at-trv-msg', t('at_trv_saved'), 'ok'); })
        .catch(function (e) { b.disabled = false; say('at-trv-msg', errText(e), 'err'); });
    });
    $('f-start').addEventListener('input', updOtw); $('f-start').addEventListener('change', updOtw); $('f-travel').addEventListener('change', updOtw);
    $('bf-from').addEventListener('change', loadPackFree); $('bf-pack').addEventListener('change', loadPackFree);
    window.addEventListener('resize', function () { clearTimeout(window.__rz); window.__rz = setTimeout(renderCal, 200); });
    $('s-pick').addEventListener('click', function () { $('s-file').click(); });
    $('s-file').addEventListener('change', function () { addFiles($('s-file').files); $('s-file').value = ''; });
    ['dragenter', 'dragover'].forEach(function (n) { $('s-drop').addEventListener(n, function (e) { e.preventDefault(); $('s-drop').classList.add('over'); }); });
    ['dragleave', 'drop'].forEach(function (n) { $('s-drop').addEventListener(n, function (e) { e.preventDefault(); $('s-drop').classList.remove('over'); }); });
    $('s-drop').addEventListener('drop', function (e) { if (e.dataTransfer && e.dataTransfer.files) addFiles(e.dataTransfer.files); });
    $('s-back').addEventListener('click', function () { if (!sBusy) showSuratList(); });
    $('d-close').addEventListener('click', closeDetail);
    $('v-close').addEventListener('click', closeMail);
    $('dsheet').addEventListener('click', function (e) { if (e.target === $('dsheet')) closeDetail(); });
    $('vsheet').addEventListener('click', function (e) { if (e.target === $('vsheet')) closeMail(); });
    $('sf').addEventListener('submit', function (e) { e.preventDefault(); });
    resetSurat(true);
    $('n-add').addEventListener('click', function () { openNote(null); });
    $('n-q').addEventListener('input', renderNotes);
    $('nf').addEventListener('submit', submitNote);
    $('nf-cancel').addEventListener('click', closeNote);
    $('nsheet').addEventListener('click', function (e) { if (e.target === $('nsheet')) closeNote(); });
    $('j-add').addEventListener('click', function () { openForm(null); });
    $('jf').addEventListener('submit', submitForm);
    $('jf-cancel').addEventListener('click', closeForm);
    $('j-sync').addEventListener('click', function () {
      var b = $('j-sync'); if (b.disabled) return;
      b.disabled = true; say('j-sync-msg', t('sy_run'));
      api('jadwalSyncNow', {}).then(function (r) {
        var push = (r.push.dibuat || 0) + (r.push.diperbarui || 0) + (r.push.dihapus || 0), pull = ((r.pull && r.pull.diubah) || 0) + ((r.pull && r.pull.dibatalkan) || 0);
        var msg = t('sy_done', { a: push, b: pull }), bad = false;
        if (r.push.galat) { msg += ' ' + t('sy_err', { n: r.push.galat }); bad = true; }
        if (r.pull && r.pull.started) msg += ' ' + t('sy_started');
        if (r.pull && r.pull.sheetMenang) msg += ' ' + t('sy_sheetwin', { n: r.pull.sheetMenang });
        if (r.tanda && r.tanda.total >= 3 && r.tanda.cocok < r.tanda.total / 2) { msg += ' ' + t('sy_sig'); bad = true; }
        say('j-sync-msg', msg, bad ? 'err' : 'ok');
        homeStale = true; if (calMode !== 'list') loadCal(true); else reloadJadwalView(true);
      }).catch(function (e) { if (e && e.code === 'unauthorized') logout(t('err_unauthorized')); else say('j-sync-msg', errText(e), 'err'); })
        .then(function () { b.disabled = false; });
    });
    $('btn-menu').addEventListener('click', function () { setMenu(!document.body.classList.contains('menu-open')); });
    $('nav-ov').addEventListener('click', function () { setMenu(false); });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && document.body.classList.contains('menu-open')) { setMenu(false); $('btn-menu').focus(); } });
    window.addEventListener('resize', function () { if (window.innerWidth >= 900 && document.body.classList.contains('menu-open')) setMenu(false); });
    document.querySelectorAll('.seg-pat .seg-a').forEach(function (b) { b.addEventListener('click', function () { setPat(b.getAttribute('data-pat')); }); });
    $('g-make').addEventListener('click', genDays);
    $('f-addday').addEventListener('click', addDay);
    $('sheet').addEventListener('click', function (e) { if (e.target === $('sheet')) closeForm(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (!$('sheet').hidden) closeForm(); else if (!$('nsheet').hidden) closeNote(); else if (!$('dsheet').hidden) closeDetail(); else if (!$('vsheet').hidden) closeMail(); } });
    $('btn-logout').addEventListener('click', function () { logout(''); });

    applyLang();

    if (!configOk()) {
      show('view-login');
      say('login-msg', t('err_config'), 'err');
      return;
    }

    state.session = loadSession();
    if (state.session) { enterApp(); initGoogle(); return; }

    show('view-login');
    initGoogle();
    setTimeout(function () { if (!googleReady) say('login-msg', t('err_google_load'), 'err'); }, 8000);
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () { /* abaikan */ }); });
  }

  function safeBoot() {
    try { boot(); versionBanner(); }
    catch (e) {
      console.error(e);
      var bt = document.getElementById('view-boot');
      if (bt) { bt.hidden = false; bt.textContent = 'Gagal memuat aplikasi: ' + (e && e.message) + '. Biasanya karena file index.html dan app.js tidak sama versinya. Upload ulang semua file frontend dari paket terbaru, lalu muat ulang dua kali.'; bt.style.padding = '24px 18px'; }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', safeBoot); else safeBoot();
})();
