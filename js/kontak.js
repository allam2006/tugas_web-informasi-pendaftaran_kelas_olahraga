<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Instruktur & Fasilitas — IronPulse Gym</title>
  <link rel="stylesheet" href="css/style.css">
  <style>
    .inst-img, .galeri-img {
      width: 100%;
      aspect-ratio: 4 / 3;
      object-fit: cover;
      border-radius: 8px;
      margin-bottom: 12px;
      background: var(--border);
    }
    .filter-group {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 24px;
    }
  </style>
</head>
<body>
  <header id="navbar"></header>

  <main class="container">
    <section aria-labelledby="heading-instruktur">
      <h1 id="heading-instruktur">Tim Instruktur Kami</h1>
      <div class="filter-group" role="group" aria-label="Filter kategori instruktur">
        <button type="button" class="btn btn-outline filter-btn active" data-kat="Semua" aria-pressed="true">Semua</button>
        <button type="button" class="btn btn-outline filter-btn" data-kat="Cardio" aria-pressed="false">Cardio</button>
        <button type="button" class="btn btn-outline filter-btn" data-kat="Yoga" aria-pressed="false">Yoga</button>
        <button type="button" class="btn btn-outline filter-btn" data-kat="Strength" aria-pressed="false">Strength</button>
        <button type="button" class="btn btn-outline filter-btn" data-kat="Boxing" aria-pressed="false">Boxing</button>
      </div>
      <div id="instruktur-list" class="grid" aria-live="polite"></div>
    </section>

    <section aria-labelledby="heading-galeri">
      <h2 id="heading-galeri">Galeri Fasilitas Gym</h2>
      <div class="grid">
        <div class="card">
          <img
            src="assets/gym-weights.jpg"
            alt="Area Beban"
            class="galeri-img"
            loading="lazy"
            onerror="this.onerror=null;this.src='https://placehold.co/400x300?text=Area+Free+Weights';"
          >
          <h3>Area Free Weights</h3>
        </div>
        <div class="card">
          <img
            src="assets/gym-studio.jpg"
            alt="Studio Kelas"
            class="galeri-img"
            loading="lazy"
            onerror="this.onerror=null;this.src='https://placehold.co/400x300?text=Studio+Yoga+%26+Cardio';"
          >
          <h3>Studio Yoga & Cardio</h3>
        </div>
        <div class="card">
          <img
            src="assets/gym-ring.jpg"
            alt="Zona Boxing"
            class="galeri-img"
            loading="lazy"
            onerror="this.onerror=null;this.src='
