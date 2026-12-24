    // Universal Custom Tour Modal Controls
    window.openCustomTourModal = function() {
      var m = document.getElementById('custom-tour-modal');
      if (m) {
        m.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      }
    };

    window.closeCustomTourModal = function() {
      var m = document.getElementById('custom-tour-modal');
      if (m) {
        m.classList.add('hidden');
        document.body.style.overflow = '';
      }
    };

    // Universal Specific Tour Booking Modal Controls
    window.currentBookingConfig = {
      title: '',
      basePrice: 1990,
      hasCamping: false,
      campingPrice: 350
    };

    window.openTourBookingModal = function(config) {
      var isEn = document.documentElement.lang === 'en';
      
      var title = (config && config.title) || "";
      var basePrice = (config && config.basePrice) || 0;
      var hasCamping = config && typeof config.hasCamping === 'boolean' ? config.hasCamping : false;
      var campingPrice = (config && config.campingPrice) || 350;

      if (!title) {
        var dayWidgetForTitle = document.querySelector('.day-tour-booking-widget');
        if (dayWidgetForTitle && dayWidgetForTitle.getAttribute('data-tour-title')) {
          title = dayWidgetForTitle.getAttribute('data-tour-title').trim();
        }
        if (!title) {
          var bookingWidget = document.getElementById('booking-widget');
          if (bookingWidget) {
            var h3 = bookingWidget.querySelector('h3');
            if (h3) title = h3.textContent.trim();
          }
        }
        if (!title) {
          var h1 = document.querySelector('h1');
          if (h1) title = h1.textContent.trim();
        }
      }

      if (!basePrice) {
        var dayWidget = document.querySelector('.day-tour-booking-widget');
        if (dayWidget && dayWidget.getAttribute('data-base-price')) {
          var dayParsed = parseInt(dayWidget.getAttribute('data-base-price'), 10);
          if (dayParsed > 0) basePrice = dayParsed;
        }
      }

      if (!basePrice) {
        var priceDisplay = document.getElementById('tour-price-display');
        if (priceDisplay) {
          if (priceDisplay.getAttribute('data-base-price')) {
            basePrice = parseInt(priceDisplay.getAttribute('data-base-price'), 10) || 1990;
          } else {
            var num = priceDisplay.textContent.replace(/[^0-9]/g, '');
            if (num) basePrice = parseInt(num, 10);
          }
        } else {
          var bookingWidget = document.getElementById('booking-widget');
          if (bookingWidget) {
            var priceMatch = bookingWidget.textContent.match(/(?:À partir de|From)\s*([0-9\s,]+)\s*€/i);
            if (priceMatch && priceMatch[1]) {
              basePrice = parseInt(priceMatch[1].replace(/[^0-9]/g, ''), 10);
            }
          }
        }
      }
      if (!basePrice) basePrice = 1990;

      var optionType = 'camping';
      var optionTitle = isEn ? "Option: Wild Jungle Camping" : "Option : Camping sauvage en jungle";
      var optionDesc = isEn ? "Total immersion at Lalmati Bhale camp with our trackers, campfire & deep jungle night sounds." : "Immersion totale au camp de Lalmati Bhale avec nos pisteurs, feu de camp et écoute nocturne.";
      var optionRowLabel = isEn ? "Wild Camping Option:" : "Option Camping sauvage :";

      if (document.getElementById('guide-room-option-card') || document.getElementById('toggle-guide-room-btn')) {
        hasCamping = true;
        optionType = 'guide-room';
        campingPrice = 12;
        optionTitle = isEn ? "Option: Night at your guide's place" : "Option : Nuit chez votre guide";
        optionDesc = isEn ? "Air-conditioned room, traditional dinner & breakfast next morning included." : "Chambre climatisée, dîner traditionnel & petit-déjeuner le lendemain matin inclus.";
        optionRowLabel = isEn ? "Guide Accommodation (+12€):" : "Nuit chez le guide (+12€) :";
      } else if (document.getElementById('drawing-option-card') || document.getElementById('toggle-drawing-btn') || document.getElementById('sidebar-drawing-checkbox')) {
        hasCamping = true;
        optionType = 'drawing';
        campingPrice = 525;
        optionTitle = isEn ? "Option: Drawing Mentorship with Sarah Plage (+525€)" : "Option : Accompagnement dessin avec Sarah Plage (+525€)";
        optionDesc = isEn ? "Daily plein-air sketching & watercolor guidance throughout the 15-day journey with professional artist Sarah Plage." : "Ateliers quotidiens, croquis sur le vif & masterclass aquarelle avec l'artiste dessinatrice professionnelle Sarah Plage.";
        optionRowLabel = isEn ? "Sarah Plage Mentorship (+525€):" : "Option Sarah Plage (+525€) :";
      } else if (document.getElementById('comfort-option-card') || document.getElementById('toggle-comfort-btn') || document.getElementById('sidebar-comfort-checkbox')) {
        hasCamping = true;
        optionType = 'comfort';
        campingPrice = 390;
        optionTitle = isEn ? "Option: Single Room Supplement (Private Room)" : "Option : Chambre individuelle (Single)";
        optionDesc = isEn ? "Private single room accommodation throughout the entire 15-day journey." : "Hébergement en chambre individuelle privée tout au long du séjour.";
        optionRowLabel = isEn ? "Single Room Option:" : "Option Chambre individuelle :";
      } else if (!hasCamping) {
        if (document.getElementById('camping-option-card') || document.getElementById('toggle-camping-btn')) {
          hasCamping = true;
          optionType = 'camping';
          campingPrice = 350;
        }
      }

      window.currentBookingConfig = {
        title: title || (isEn ? "Nepal Safari & Expedition" : "Séjour Safari Népal"),
        basePrice: basePrice,
        hasCamping: hasCamping,
        campingPrice: campingPrice,
        optionType: optionType,
        optionTitle: optionTitle,
        optionDesc: optionDesc,
        optionRowLabel: optionRowLabel
      };

      var titleEl = document.getElementById('booking-modal-tour-title');
      if (titleEl) titleEl.textContent = window.currentBookingConfig.title;

      var optionTitleEl = document.getElementById('booking-modal-option-title');
      if (optionTitleEl) optionTitleEl.textContent = optionTitle;
      var optionDescEl = document.getElementById('booking-modal-option-desc');
      if (optionDescEl) optionDescEl.textContent = optionDesc;
      var optionPriceTagEl = document.getElementById('booking-modal-camping-price-tag');
      if (optionPriceTagEl) optionPriceTagEl.textContent = '+' + campingPrice + ' € / pers';
      var optionRowLabelEl = document.getElementById('booking-modal-option-row-label');
      if (optionRowLabelEl) optionRowLabelEl.textContent = optionRowLabel;

      var campingContainer = document.getElementById('booking-modal-option-container');
      var campingCheckbox = document.getElementById('booking-modal-camping-checkbox');
      
      if (campingContainer) {
        if (hasCamping) {
          campingContainer.classList.remove('hidden');
          if (campingCheckbox) {
            campingCheckbox.checked = !!(window.isCampingSelected || window.isComfortSelected || window.isDrawingSelected);
          }
        } else {
          campingContainer.classList.add('hidden');
          if (campingCheckbox) campingCheckbox.checked = false;
        }
      }

      var dateInput = document.getElementById('booking-date-input');
      if (dateInput) {
        var prefillDate = (config && config.departureDate) || "";
        if (!prefillDate) {
          var dateEl = document.getElementById('tour-confirmed-dates');
          if (dateEl) prefillDate = dateEl.getAttribute('data-date') || "";
        }
        if (prefillDate) {
          dateInput.value = prefillDate;
        }
      }

      window.updateBookingModalCalculations();

      var m = document.getElementById('tour-booking-modal');
      if (m) {
        m.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      }
    };

    window.openBookingForm = window.openTourBookingModal;
    window.openBookingModal = window.openTourBookingModal;

    window.closeTourBookingModal = function() {
      var m = document.getElementById('tour-booking-modal');
      if (m) {
        m.classList.add('hidden');
        document.body.style.overflow = '';
      }
    };

    window.toggleBookingModalCamping = function(isChecked) {
      if (window.currentBookingConfig && window.currentBookingConfig.optionType === 'comfort') {
        if (typeof window.toggleComfortOption === 'function') {
          if (window.isComfortSelected !== isChecked) {
            window.toggleComfortOption(390);
          }
        } else {
          window.isComfortSelected = isChecked;
          window.isCampingSelected = isChecked;
        }
      } else if (window.currentBookingConfig && window.currentBookingConfig.optionType === 'drawing') {
        if (typeof window.toggleDrawingOption === 'function') {
          if (window.isDrawingSelected !== isChecked) {
            window.toggleDrawingOption(525);
          }
        } else {
          window.isDrawingSelected = isChecked;
          window.isCampingSelected = isChecked;
        }
      } else {
        if (typeof window.isCampingSelected !== 'undefined') {
          if (window.isCampingSelected !== isChecked) {
            if (typeof window.toggleCampingOption === 'function') {
              window.toggleCampingOption(350);
            } else {
              window.isCampingSelected = isChecked;
            }
          }
        } else {
          window.isCampingSelected = isChecked;
        }
      }
      window.updateBookingModalCalculations();
    };

    window.updateBookingModalCalculations = function() {
      var isEn = document.documentElement.lang === 'en';
      var config = window.currentBookingConfig || { basePrice: 1990, hasCamping: false, campingPrice: 350 };
      var travelersSelect = document.getElementById('booking-travelers-select');
      var travelers = travelersSelect ? parseInt(travelersSelect.value, 10) || 2 : 2;

      var campingCheckbox = document.getElementById('booking-modal-camping-checkbox');
      var isCamping = campingCheckbox && campingCheckbox.checked && config.hasCamping;

      var basePrice = config.basePrice || 1990;
      var extraPerPerson = isCamping ? (config.campingPrice || 350) : 0;
      var pricePerPerson = basePrice + extraPerPerson;
      var total = pricePerPerson * travelers;

      function fmt(n) {
        return isEn ? n.toLocaleString('en-US') + ' €' : n.toLocaleString('fr-FR') + ' €';
      }

      var baseDisplay = document.getElementById('booking-modal-base-display');
      if (baseDisplay) baseDisplay.textContent = fmt(basePrice);

      var optionRow = document.getElementById('booking-modal-option-row');
      var optionDisplay = document.getElementById('booking-modal-option-display');
      if (optionRow && optionDisplay) {
        if (isCamping) {
          optionRow.classList.remove('hidden');
          optionDisplay.textContent = '+' + fmt(config.campingPrice || 350) + ' / ' + (isEn ? 'person' : 'pers.');
        } else {
          optionRow.classList.add('hidden');
        }
      }

      var countDisplay = document.getElementById('booking-modal-count-display');
      if (countDisplay) countDisplay.textContent = travelers === 8 ? '8+' : String(travelers);

      var countLabel = document.getElementById('booking-modal-count-label');
      if (countLabel) {
        countLabel.textContent = isEn
          ? (travelers === 1 ? 'traveler' : 'travelers')
          : (travelers === 1 ? 'voyageur' : 'voyageurs');
      }

      var totalDisplay = document.getElementById('booking-modal-total-display');
      if (totalDisplay) totalDisplay.textContent = (travelers === 8 ? (isEn ? 'From ' : 'Dès ') : '') + fmt(total);
    };

    window.handleTourBookingSubmit = async function(e) {
      if (e && e.preventDefault) e.preventDefault();
      var honey = document.getElementById('booking-honey');
      if (honey && honey.value) return false;

      var isEn = document.documentElement.lang === 'en';
      var btn = document.getElementById('booking-submit-btn');
      var successBox = document.getElementById('booking-modal-success');
      var errorBox = document.getElementById('booking-modal-error');
      var form = document.getElementById('tour-booking-form');

      if (successBox) successBox.classList.add('hidden');
      if (errorBox) errorBox.classList.add('hidden');

      if (btn) {
        btn.disabled = true;
        btn.innerHTML = isEn ? 'Sending your quote request...' : 'Envoi de votre demande en cours...';
      }

      var config = window.currentBookingConfig || {};
      var dateVal = ((document.getElementById('booking-date-input') || {}).value || '').trim() || (isEn ? 'Flexible dates' : 'Dates flexibles');
      var travelersVal = (document.getElementById('booking-travelers-select') || {}).value || '2';
      var isCamping = (document.getElementById('booking-modal-camping-checkbox') || {}).checked;
      var isFlights = (document.getElementById('booking-modal-flights-checkbox') || {}).checked;
      var firstname = (document.getElementById('booking-firstname') || {}).value || '';
      var lastname = (document.getElementById('booking-lastname') || {}).value || '';
      var email = (document.getElementById('booking-email') || {}).value || '';
      var phone = (document.getElementById('booking-phone') || {}).value || '';
      var notes = (document.getElementById('booking-notes') || {}).value || '';
      
      var totalVal = (document.getElementById('booking-modal-total-display') || {}).textContent || '';

      var optionLabelKey = config.optionType === 'comfort' 
        ? 'option_chambre_individuelle_single' 
        : (config.optionType === 'drawing' ? 'option_accompagnement_dessin_sarah_plage' : 'option_camping_sauvage');
      var optionLabelVal = isCamping 
        ? ("OUI (+" + (config.campingPrice || 350) + " €/pers.)") 
        : (config.optionType === 'drawing' ? "NON (Sans option dessin)" : "NON (Hébergement standard)");

      var payload = {
        _subject: (isEn ? "New Quote Inquiry: " : "Demande de devis circuit : ") + (config.title || "Séjour"),
        _template: "table",
        _captcha: "false",
        _honey: "",
        _replyto: email,
        type_demande: "Demande de devis circuit",
        circuit: config.title || "Circuit Jungle Nepal",
        date_depart_souhaitee: dateVal,
        nombre_voyageurs: travelersVal === '8' ? '8+ voyageurs' : travelersVal,
        [optionLabelKey]: optionLabelVal,
        vols_internationaux: isEn ? "" : (isFlights ? "OUI (Proposition avec vols souhaitée via MyWay)" : "NON (Vols gérés par le voyageur)"),
        budget_indicatif: totalVal,
        client_nom_complet: (firstname + ' ' + lastname).trim(),
        email: email,
        telephone_whatsapp: phone,
        remarques_demandes: notes,
        page_url: window.location.href,
        date_envoi: new Date().toLocaleString(isEn ? 'en-US' : 'fr-FR')
      };

      var isSuccess = false;
      try {
        var res = await fetch('/api/send-inquiry.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (res.ok) isSuccess = true;
      } catch (err) {
        console.warn('Booking submit fetch error:', err);
      }

      if (isSuccess) {
        if (typeof window.trackGoogleAdsLead === 'function') {
          var numericTotal = parseInt(String(totalVal || '').replace(/[^\d]/g, ''), 10) || 1.0;
          window.trackGoogleAdsLead('tour_booking_form:' + ((config && config.title) || 'circuit'), numericTotal);
        }
        if (form) form.reset();
        if (successBox) successBox.classList.remove('hidden');
        if (btn) {
          btn.innerHTML = isEn ? '✓ Quote request sent!' : '✓ Demande de devis transmise avec succès !';
          btn.classList.add('bg-emerald-700');
          setTimeout(function() {
            closeTourBookingModal();
            btn.innerHTML = isEn ? 'Send My Free Quote Request →' : 'Envoyer ma demande de devis gratuit →';
            btn.classList.remove('bg-emerald-700');
            btn.disabled = false;
          }, 3500);
        }
      } else {
        if (errorBox) errorBox.classList.remove('hidden');
        if (btn) {
          btn.innerHTML = isEn ? 'Retry submission →' : 'Réessayer l\'envoi →';
          btn.disabled = false;
        }
      }
      return false;
    };

    // Close on background click
    document.addEventListener('click', function(e) {
      var customModal = document.getElementById('custom-tour-modal');
      if (customModal && e.target === customModal) {
        closeCustomTourModal();
      }
      var bookingModal = document.getElementById('tour-booking-modal');
      if (bookingModal && e.target === bookingModal) {
        closeTourBookingModal();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        closeCustomTourModal();
        closeTourBookingModal();
      }
    });

    // Handle Custom Tour Submission to FormSubmit
    window.handleCustomTourSubmit = async function(e) {
      if (e && e.preventDefault) e.preventDefault();
      var honey = document.getElementById('custom-honey');
      if (honey && honey.value) return false;

      var isEn = document.documentElement.lang === 'en';
      var btn = document.getElementById('custom-tour-submit-btn');
      var successBox = document.getElementById('custom-tour-success');
      var errorBox = document.getElementById('custom-tour-error');
      var form = document.getElementById('custom-tour-form');

      if (successBox) successBox.classList.add('hidden');
      if (errorBox) errorBox.classList.add('hidden');

      var prenom = (document.getElementById('custom-firstname')?.value || '').trim();
      var nom = (document.getElementById('custom-lastname')?.value || '').trim();
      var email = (document.getElementById('custom-email')?.value || '').trim();
      var phone = (document.getElementById('custom-phone')?.value || '').trim();
      var travelers = (document.getElementById('custom-travelers')?.value || '').trim();
      var duration = (document.getElementById('custom-duration')?.value || '').trim();
      var notes = (document.getElementById('custom-notes')?.value || '').trim();
      var isFlightsCustom = (document.getElementById('custom-flights-checkbox') || {}).checked;

      // Collect selected priorities checkboxes
      var priorities = [];
      var checkedBoxes = document.querySelectorAll('input[name="custom_priority"]:checked');
      checkedBoxes.forEach(function(box) { priorities.push(box.value); });

      if (!prenom || !email) {
        if (errorBox) {
          document.getElementById('custom-tour-error-text').textContent = isEn ? 'Please fill in all required fields (*).' : 'Veuillez remplir tous les champs obligatoires (*).';
          errorBox.classList.remove('hidden');
        }
        return false;
      }

      if (btn) {
        btn.innerHTML = '<span class="inline-flex items-center gap-2"><span>' + (isEn ? 'Sending request...' : 'Transmission en cours...') + '</span> <svg class="animate-spin w-4 h-4 text-white" viewBox="0 0 24 24" fill="none"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg></span>';
        btn.disabled = true;
      }

      var payload = {
        _subject: '🌟 NOUVEAU PROJET SUR-MESURE : ' + prenom + ' ' + nom + ' (' + travelers + ' - ' + duration + ')',
        _template: 'table',
        _captcha: 'false',
        _honey: '',
        _replyto: email,
        type_demande: 'Voyage Sur-Mesure & Privatisé',
        client_nom_complet: prenom + ' ' + nom,
        email: email,
        telephone_whatsapp: phone,
        nombre_voyageurs: travelers,
        duree_estimee: duration,
        priorites_choisies: priorities.join(', '),
        vols_internationaux: isEn ? "" : (isFlightsCustom ? "OUI (Proposition avec vols souhaitée via MyWay)" : "NON (Vols gérés par le voyageur)"),
        details_du_projet: notes,
        date_envoi: new Date().toLocaleString(isEn ? 'en-US' : 'fr-FR')
      };

      var isSuccess = false;
      try {
        var res = await fetch('/api/send-inquiry.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (res.ok) isSuccess = true;
      } catch (err) {
        console.warn('Custom tour form fetch error:', err);
      }

      if (isSuccess) {
        if (typeof window.trackGoogleAdsLead === 'function') {
          window.trackGoogleAdsLead('custom_tour_form', 1.0);
        }
        if (form) form.reset();
        if (successBox) successBox.classList.remove('hidden');
        if (btn) {
          btn.innerHTML = isEn ? '✓ Expedition request sent successfully!' : '✓ Projet transmis avec succès !';
          btn.classList.add('bg-emerald-700');
          setTimeout(function() {
            closeCustomTourModal();
            btn.innerHTML = isEn ? 'Send My Custom Expedition Request →' : 'Envoyer ma demande de voyage sur-mesure →';
            btn.classList.remove('bg-emerald-700');
            btn.disabled = false;
          }, 3500);
        }
      } else {
        if (errorBox) {
          errorBox.classList.remove('hidden');
        }
        if (btn) {
          btn.innerHTML = isEn ? 'Retry submission →' : 'Réessayer l\'envoi →';
          btn.disabled = false;
        }
      }
      return false;
    };

    // Universal Tour Share Menu & Clipboard Handler
    window.handleShareTour = function(e) {
      if (e && e.stopPropagation) e.stopPropagation();
      var menu = document.getElementById('share-menu');
      var pageUrl = window.location.href;
      var pageTitle = document.title || 'Jungle Nepal Adventure';

      if (navigator.share && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
        navigator.share({
          title: pageTitle,
          url: pageUrl
        }).catch(function() {});
        return;
      }

      if (!menu) return;
      var isClosed = menu.classList.contains('opacity-0');
      
      if (!isClosed) {
        menu.classList.add('opacity-0', 'translate-y-2', 'pointer-events-none');
      } else {
        var wa = document.getElementById('share-whatsapp');
        if (wa) {
          wa.href = 'https://api.whatsapp.com/send?text=' + encodeURIComponent(pageTitle + ' ' + pageUrl);
        }
        var mail = document.getElementById('share-email');
        if (mail) {
          var isEn = document.documentElement.lang === 'en';
          mail.href = 'mailto:?subject=' + encodeURIComponent(pageTitle) + '&body=' + encodeURIComponent((isEn ? 'Check out this journey in Nepal: ' : 'Découvrez ce voyage au Népal : ') + pageUrl);
        }
        menu.classList.remove('opacity-0', 'translate-y-2', 'pointer-events-none');
        if (typeof lucide !== 'undefined' && lucide.createIcons) {
          lucide.createIcons();
        }
      }
    };

    window.copyTourLink = function() {
      var pageUrl = window.location.href;
      function showCopyToast() {
        var isEn = document.documentElement.lang === 'en';
        var copyBtn = document.querySelector('#share-menu button span');
        if (copyBtn) {
          var orig = copyBtn.textContent;
          copyBtn.textContent = isEn ? '✓ Link copied!' : '✓ Lien copié !';
          setTimeout(function() { copyBtn.textContent = orig; }, 2500);
        }
      }
      function fallbackCopy() {
        var input = document.createElement('input');
        input.value = pageUrl;
        document.body.appendChild(input);
        input.select();
        try {
          document.execCommand('copy');
          showCopyToast();
        } catch (err) {}
        document.body.removeChild(input);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(pageUrl).then(showCopyToast).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
    };

    document.addEventListener('click', function(e) {
      var shareBtn = document.getElementById('share-btn');
      var shareMenu = document.getElementById('share-menu');
      if (shareMenu && !shareMenu.contains(e.target) && (!shareBtn || !shareBtn.contains(e.target))) {
        shareMenu.classList.add('opacity-0', 'translate-y-2', 'pointer-events-none');
      }
    });
