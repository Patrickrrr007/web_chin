(function () {
  'use strict';

  const BOOK_MODAL_ID = 'bookModal';
  const SUBSCRIBE_MODAL_ID = 'subscribeModal';
  const CHAT_MODAL_ID = 'chatModal';

  function getModal(id) {
    return document.getElementById(id);
  }

  function openModal(id) {
    const modal = getModal(id);
    if (modal) {
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeModal(id) {
    const modal = getModal(id);
    if (modal) {
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  function setupModalClose() {
    document.querySelectorAll('[data-close]').forEach(function (el) {
      el.addEventListener('click', function () {
        const id = this.getAttribute('data-close');
        if (id) closeModal(id);
      });
    });
  }

  function setupBookButtons() {
    var bookIds = [
      'openBookNav',
      'openBookHero',
      'openBookServices',
      'openBookDiscount',
      'openBookAbout',
      'openBookWhy'
    ];
    bookIds.forEach(function (id) {
      var btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          openModal(BOOK_MODAL_ID);
        });
      }
    });
  }

  function setupSubscribeButton() {
    var btn = document.getElementById('openSubscribe');
    if (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        openModal(SUBSCRIBE_MODAL_ID);
      });
    }
  }

  function setupChatButton() {
    var btn = document.getElementById('openChat');
    if (btn) {
      btn.addEventListener('click', function () {
        openModal(CHAT_MODAL_ID);
      });
    }
  }

  function setupForms() {
    var bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
      bookingForm.addEventListener('submit', function (e) {
        e.preventDefault();
        alert('Thank you! Your booking request has been submitted. We will contact you shortly.');
        closeModal(BOOK_MODAL_ID);
        bookingForm.reset();
      });
    }

    var newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
      newsletterForm.addEventListener('submit', function (e) {
        e.preventDefault();
        alert('Thanks for subscribing! You will receive your $50 off code by email.');
        closeModal(SUBSCRIBE_MODAL_ID);
        newsletterForm.reset();
      });
    }

    var quoteForm = document.getElementById('quoteForm');
    if (quoteForm) {
      quoteForm.addEventListener('submit', function (e) {
        e.preventDefault();
        alert('Thank you! Your quote request has been sent. We will get back to you soon.');
        quoteForm.reset();
      });
    }

    var chatForm = document.getElementById('chatForm');
    if (chatForm) {
      chatForm.addEventListener('submit', function (e) {
        e.preventDefault();
        alert('Message sent! We will reply as soon as possible.');
        closeModal(CHAT_MODAL_ID);
        chatForm.reset();
      });
    }
  }

  function setupLearnMore() {
    var learnIds = ['learnLightDemolition', 'learnFurniture', 'learnAppliance', 'learnConstruction'];
    learnIds.forEach(function (id) {
      var link = document.getElementById(id);
      if (link) {
        link.addEventListener('click', function (e) {
          e.preventDefault();
          var services = document.getElementById('services');
          if (services) services.scrollIntoView({ behavior: 'smooth' });
        });
      }
    });
  }

  function setupReadMoreReviews() {
    var link = document.getElementById('readMoreReviews');
    if (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var contact = document.getElementById('contact');
        if (contact) contact.scrollIntoView({ behavior: 'smooth' });
      });
    }
  }

  function setupEscapeKey() {
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeModal(BOOK_MODAL_ID);
        closeModal(SUBSCRIBE_MODAL_ID);
        closeModal(CHAT_MODAL_ID);
      }
    });
  }

  setupModalClose();
  setupBookButtons();
  setupSubscribeButton();
  setupChatButton();
  setupForms();
  setupLearnMore();
  setupReadMoreReviews();
  setupEscapeKey();
})();
