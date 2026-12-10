// 1. Vue.js 3 Components (Gallery + Guestbook/Survey)
const { createApp } = Vue;

const app = createApp({
  data() {
    return {
      selectedPhoto: null,
      // Second photo (../pic3.jpg) removed
      photos: [
        { src: '../pic2.jpg', caption: 'Photo 1' },
        { src: '../pic4.jpg', caption: 'Photo 2' },
        { src: '../pic5.jpg', caption: 'Photo 3' },
        { src: '../pic8.JPG', caption: 'Photo 4' },
        { src: '../pic12.jpg', caption: 'Photo 5' }
      ],
      entries: JSON.parse(localStorage.getItem('heley_portfolio_guestbook')) || [
        {
          name: 'Visitor',
          rating: 5,
          favorite: 'Hobbies',
          comment: 'Clean layout and great slate color!',
          date: 'Dec 2026'
        }
      ]
    };
  },
  methods: {
    openPhoto(photo) {
      this.selectedPhoto = photo;
    },
    addEntry(newEntry) {
      this.entries.unshift(newEntry);
      localStorage.setItem('heley_portfolio_guestbook', JSON.stringify(this.entries));
    }
  }
});

// Vue Component 1: Picture Gallery
app.component('picture-gallery', {
  props: ['photos'],
  emits: ['select-photo'],
  template: `
    <div class="row g-3">
      <div class="col-6 col-md-4" v-for="(photo, index) in photos" :key="index">
        <img
          :src="photo.src"
          :alt="photo.caption"
          class="gallery-thumb"
          @click="$emit('select-photo', photo)"
        >
      </div>
    </div>
  `
});

// Vue Component 2: Survey / Comments / Guestbook Form
app.component('guestbook-form', {
  emits: ['add-entry'],
  data() {
    return {
      name: '',
      rating: 5,
      favorite: 'Hobbies',
      comment: '',
      saved: false
    };
  },
  methods: {
    submitGuestbook() {
      if (!this.name.trim() || !this.comment.trim()) return;

      this.$emit('add-entry', {
        name: this.name.trim(),
        rating: this.rating,
        favorite: this.favorite,
        comment: this.comment.trim(),
        date: new Date().toLocaleDateString()
      });

      this.name = '';
      this.comment = '';
      this.rating = 5;
      this.saved = true;
      setTimeout(() => { this.saved = false; }, 2500);
    }
  },
  template: `
    <form @submit.prevent="submitGuestbook">
      <div class="mb-2">
        <label class="form-label small fw-semibold">Name</label>
        <input v-model="name" type="text" class="form-control form-control-sm" placeholder="Your name" required>
      </div>
      <div class="row g-2 mb-2">
        <div class="col-6">
          <label class="form-label small fw-semibold">Rating</label>
          <select v-model.number="rating" class="form-select form-select-sm">
            <option :value="5">5 ★</option>
            <option :value="4">4 ★</option>
            <option :value="3">3 ★</option>
            <option :value="2">2 ★</option>
            <option :value="1">1 ★</option>
          </select>
        </div>
        <div class="col-6">
          <label class="form-label small fw-semibold">Favorite Section</label>
          <select v-model="favorite" class="form-select form-select-sm">
            <option>About</option>
            <option>Education</option>
            <option>Experience</option>
            <option>Hobbies</option>
            <option>Gallery</option>
          </select>
        </div>
      </div>
      <div class="mb-2">
        <label class="form-label small fw-semibold">Comment / Feedback</label>
        <textarea v-model="comment" rows="3" class="form-control form-control-sm" placeholder="Write a message..." required></textarea>
      </div>
      <button type="submit" class="btn btn-sm btn-slate">Submit</button>
      <span v-if="saved" class="small text-success ms-2 fw-semibold">Saved!</span>
    </form>
  `
});

app.mount('#app');

// 2. Vanilla JavaScript Helpers
document.addEventListener('DOMContentLoaded', () => {
  // Dark Mode Toggle
  const themeBtn = document.getElementById('theme-toggle');
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    themeBtn.textContent = document.body.classList.contains('dark-mode') ? 'Light Mode' : 'Dark Mode';
  });

  // Live Clock in Terminal
  const clockEl = document.getElementById('live-clock');
  const updateClock = () => {
    clockEl.textContent = new Date().toLocaleString('en-PH', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
  };
  updateClock();
  setInterval(updateClock, 1000);

  // Experience Filter Buttons
  const topics = {
    web: {
      title: 'Web Development & Vue.js',
      text: 'Building responsive pages using HTML5, CSS3, Bootstrap 5, JavaScript, and Vue.js components.',
      badges: ['HTML5', 'CSS3', 'JavaScript', 'Vue.js 3', 'Bootstrap 5']
    },
    devops: {
      title: 'Cloud Infrastructure & Linux',
      text: 'Practicing Linux administration, virtual environments, networking, and DevOps workflows.',
      badges: ['Linux', 'Cloud Labs', 'DevOps Roadmap', 'CLI']
    },
    sql: {
      title: 'SQL Databases & Git',
      text: 'Designing relational database tables, writing SQL queries, and managing branches on GitHub.',
      badges: ['SQL', 'Relational DB', 'Git', 'GitHub']
    }
  };

  const buttons = document.querySelectorAll('#skill-buttons .btn-filter');
  const titleEl = document.getElementById('topic-title');
  const textEl = document.getElementById('topic-text');
  const badgesEl = document.getElementById('topic-badges');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const data = topics[btn.dataset.topic];
      titleEl.textContent = data.title;
      textEl.textContent = data.text;
      badgesEl.innerHTML = data.badges.map((b) => `<span class="skill-pill">${b}</span>`).join('');
    });
  });
});
