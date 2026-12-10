// 1. Vue.js 3 Application & Components (Rubric #13)
const { createApp } = Vue;

const app = createApp({
  data() {
    return {
      activePhoto: null,
      photos: [
        { src: '../pic2.jpg', caption: 'Snapshot 01' },
        { src: '../pic3.jpg', caption: 'Snapshot 02' },
        { src: '../pic4.jpg', caption: 'Snapshot 03' },
        { src: '../pic5.jpg', caption: 'Snapshot 04' },
        { src: '../pic8.JPG', caption: 'Snapshot 05' },
        { src: '../pic12.jpg', caption: 'Snapshot 06' }
      ],
      entries: JSON.parse(localStorage.getItem('heley_guestbook_v2')) || [
        {
          name: 'Visitor',
          rating: 5,
          favorite: 'Matcha & Hobbies',
          comment: 'Love the matcha theme and clean Bento layout!',
          date: 'Dec 2026'
        }
      ]
    };
  },
  methods: {
    openPhoto(photo) {
      this.activePhoto = photo;
    },
    addGuestbookEntry(entry) {
      this.entries.unshift(entry);
      localStorage.setItem('heley_guestbook_v2', JSON.stringify(this.entries));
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

// Vue Component 2: Guestbook & Survey Form
app.component('guestbook-form', {
  emits: ['add-entry'],
  data() {
    return {
      name: '',
      rating: 5,
      favorite: 'Matcha & Hobbies',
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
      <div class="mb-2">
        <label class="form-label small fw-semibold">Name</label>
        <input v-model="name" type="text" class="form-control form-control-sm" placeholder="Your name" required>
      </div>
      <div class="row g-2 mb-2">
        <div class="col-6">
          <label class="form-label small fw-semibold">Rating</label>
          <select v-model.number="rating" class="form-select form-select-sm">
            <option :value="5">5 ★ Excellent</option>
            <option :value="4">4 ★ Great</option>
            <option :value="3">3 ★ Good</option>
            <option :value="2">2 ★ Fair</option>
            <option :value="1">1 ★ Basic</option>
          </select>
        </div>
        <div class="col-6">
          <label class="form-label small fw-semibold">Favorite Part</label>
          <select v-model="favorite" class="form-select form-select-sm">
            <option>Matcha &amp; Hobbies</option>
            <option>Education Timeline</option>
            <option>IT Experience</option>
            <option>Snapshot Gallery</option>
          </select>
        </div>
      </div>
      <div class="mb-3">
        <label class="form-label small fw-semibold">Message / Matcha Recommendation</label>
        <textarea v-model="comment" rows="3" class="form-control form-control-sm" placeholder="Write a note..." required></textarea>
      </div>
      <button type="submit" class="btn btn-matcha btn-sm w-100">Post to Guestbook</button>
      <p v-if="submitted" class="text-success small mt-2 mb-0 fw-semibold">Posted to guestbook!</p>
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
    themeBtn.textContent = document.body.classList.contains('dark-mode') ? 'Light Mode' : 'Dark Mode';
  });

  // Live Clock in Terminal Card
  const clockEl = document.getElementById('live-clock');
  const tick = () => {
    clockEl.textContent = new Date().toLocaleString('en-PH', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
  };
  tick();
  setInterval(tick, 1000);

  // Interactive Tech Stack Tabs
  const stackData = {
    frontend: {
      heading: 'Frontend & Responsive Web',
      desc: 'Crafting semantic HTML5, modern CSS Grid/Flexbox layouts, Bootstrap 5 interfaces, and reactive Vue.js components.',
      tags: ['HTML5', 'CSS3', 'JavaScript ES6', 'Vue.js 3', 'Bootstrap 5']
    },
    cloud: {
      heading: 'Cloud Infrastructure & Linux',
      desc: 'Configuring virtual machines, Linux administration, container basics, and following the DevOps engineering roadmap.',
      tags: ['Linux', 'Cloud Labs', 'Networking', 'DevOps Roadmap']
    },
    data: {
      heading: 'Databases & Version Control',
      desc: 'Designing relational database schemas, writing SQL queries, and managing feature branches via Git & GitHub.',
      tags: ['SQL', 'Relational Schema', 'Git', 'GitHub Pages']
    }
  };

  const tabButtons = document.querySelectorAll('#stack-tabs .btn-stack');
  const stackHeading = document.getElementById('stack-heading');
  const stackDesc = document.getElementById('stack-desc');
  const stackTags = document.getElementById('stack-tags');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const info = stackData[btn.dataset.domain];
      stackHeading.textContent = info.heading;
      stackDesc.textContent = info.desc;
      stackTags.innerHTML = info.tags.map((t) => `<span class="chip">${t}</span>`).join('');
    });
  });
});
