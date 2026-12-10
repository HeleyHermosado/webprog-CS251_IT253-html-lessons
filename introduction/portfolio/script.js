// 1. Vue.js Application & Components (Rubric #13)
const { createApp } = Vue;

const app = createApp({
  data() {
    return {
      activePhoto: null,
      photos: [
        { src: 'images/pic2.jpg', caption: 'Personal Snapshot 1' },
        { src: 'images/pic3.jpg', caption: 'Personal Snapshot 2' },
        { src: 'images/pic4.jpg', caption: 'Personal Snapshot 3' },
        { src: 'images/pic5.jpg', caption: 'Personal Snapshot 4' },
        { src: 'images/pic8.JPG', caption: 'Personal Snapshot 5' },
        { src: 'images/pic12.jpg', caption: 'Personal Snapshot 6' }
      ],
      entries: JSON.parse(localStorage.getItem('heley_guestbook')) || [
        {
          name: 'Classmate Visitor',
          rating: 5,
          favorite: 'Picture Gallery',
          comment: 'Clean layout and great color scheme!',
          date: 'Dec 2026'
        }
      ]
    };
  },
  methods: {
    openPhoto(photo) {
      this.activePhoto = photo;
    },
    addGuestbookEntry(newEntry) {
      this.entries.unshift(newEntry);
      localStorage.setItem('heley_guestbook', JSON.stringify(this.entries));
    }
  }
});

// Vue Component 1: Picture Gallery
app.component('picture-gallery', {
  props: ['photos'],
  emits: ['select-photo'],
  template: `
    <div class="row g-3">
      <div class="col-6 col-md-4" v-for="(photo, idx) in photos" :key="idx">
        <img 
          :src="photo.src" 
          :alt="photo.caption" 
          class="gallery-img"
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
      favorite: 'About Me',
      comment: '',
      submitted: false
    };
  },
  methods: {
    submitForm() {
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
      this.submitted = true;
      setTimeout(() => { this.submitted = false; }, 3000);
    }
  },
  template: `
    <form @submit.prevent="submitForm">
      <div class="row g-2 mb-2">
        <div class="col-md-6">
          <label class="form-label small fw-semibold">Your Name</label>
          <input v-model="name" type="text" class="form-control form-control-sm" placeholder="Enter your name" required>
        </div>
        <div class="col-md-3">
          <label class="form-label small fw-semibold">Portfolio Rating</label>
          <select v-model.number="rating" class="form-select form-select-sm">
            <option :value="5">5 - Excellent</option>
            <option :value="4">4 - Very Good</option>
            <option :value="3">3 - Good</option>
            <option :value="2">2 - Fair</option>
            <option :value="1">1 - Needs Work</option>
          </select>
        </div>
        <div class="col-md-3">
          <label class="form-label small fw-semibold">Favorite Section</label>
          <select v-model="favorite" class="form-select form-select-sm">
            <option>About Me</option>
            <option>IT Experience</option>
            <option>Hobbies</option>
            <option>Picture Gallery</option>
          </select>
        </div>
      </div>
      <div class="mb-2">
        <label class="form-label small fw-semibold">Comment / Feedback</label>
        <textarea v-model="comment" rows="2" class="form-control form-control-sm" placeholder="Leave a message or suggestion..." required></textarea>
      </div>
      <button type="submit" class="btn btn-primary btn-sm">Submit Feedback</button>
      <span v-if="submitted" class="text-success small ms-2 fw-medium">Thank you! Your message was posted.</span>
    </form>
  `
});

app.mount('#app');

// 2. Vanilla JavaScript Interactivity
document.addEventListener('DOMContentLoaded', () => {
  // Dark Mode Toggle
  const themeBtn = document.getElementById('theme-toggle');
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    themeBtn.textContent = document.body.classList.contains('dark-mode')
      ? 'Toggle Light Mode'
      : 'Toggle Dark Mode';
  });

  // IT Experience Interactive Selector
  const skillSelect = document.getElementById('skill-select');
  const skillDetail = document.getElementById('skill-detail');
  const descriptions = {
    web: 'Building responsive interfaces with semantic HTML, CSS grid/flexbox, and Vue.js components.',
    cloud: 'Practicing Linux command-line administration, networking fundamentals, and cloud lab deployments.',
    db: 'Writing relational SQL queries and managing collaborative code repositories with Git and GitHub.'
  };

  skillSelect.addEventListener('change', (e) => {
    skillDetail.textContent = descriptions[e.target.value];
  });

  // Live Clock in Right Sidebar
  const clockEl = document.getElementById('live-clock');
  const updateClock = () => {
    const now = new Date();
    clockEl.textContent = now.toLocaleString('en-PH', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
  };
  updateClock();
  setInterval(updateClock, 1000);

  // Highlight Active Sidebar Link on Scroll
  const navLinks = document.querySelectorAll('.btn-nav');
  const sections = document.querySelectorAll('main section');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 140) {
        current = sec.getAttribute('id');
      }
    });
    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
});
