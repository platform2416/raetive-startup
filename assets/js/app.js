/* =========================================================
   래티브 창업·교체센터 — 배달대행 지사 창업·프로그램 이전 원페이지
   · 도입 상담 신청 폼 (Supabase public.inquiries 저장 · source: startup-landing)
   · 개인정보 처리방침 모달
   · FAQ 아코디언(구형 브라우저에서도 하나만 열림)
   · 모바일 확대(줌)·가로 흔들림 차단
   ========================================================= */
(function () {
  "use strict";

  var CFG = window.RAETIVE_CONFIG || {};

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- FAQ 아코디언: 한 번에 하나만 열림 ---------- */
  var faqItems = $all("details.faq-item");
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item && other.open) other.open = false;
      });
    });
  });

  /* ---------- 개인정보 처리방침 모달 ---------- */
  var modal = $("#privacyModal");
  var openBtns = $all("#privacyOpen, [data-privacy-open]");
  var lastFocus = null;

  function openModal() {
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    var closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }
  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  openBtns.forEach(function (btn) {
    if (modal) btn.addEventListener("click", openModal);
  });
  if (modal) {
    $all("[data-close]", modal).forEach(function (el) {
      el.addEventListener("click", closeModal);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
  });

  /* ---------- 도입 상담 신청 폼 (제출 즉시 접수 → Supabase 저장) ---------- */
  var form = $("#consultForm");
  if (form) {
    var errorBox = $("#formError");
    var doneBox = $("#consultDone");
    var againBtn = $("#consultAgain");
    var submitBtn = form.querySelector('button[type="submit"]');
    var submitLabel = submitBtn ? submitBtn.textContent : "도입 상담 신청하기";
    var honeypot = $("#cf-hp");
    var sending = false;

    var fieldName = $("#cf-name");
    var fieldPhone = $("#cf-phone");
    var fieldRegion = $("#cf-region");
    var fieldType = $("#cf-type");
    var fieldMessage = $("#cf-message");
    var fieldConsent = $("#cf-consent");

    function showError(msg, field) {
      errorBox.textContent = msg;
      errorBox.hidden = false;
      if (field) field.focus({ preventScroll: false });
    }
    function clearError() {
      errorBox.hidden = true;
      errorBox.textContent = "";
    }
    function showFailError() {
      errorBox.textContent = "접수에 실패했습니다. 잠시 후 다시 시도하시거나 ";
      var tel = document.createElement("a");
      tel.href = CFG.telLink || "tel:16881825";
      tel.textContent = CFG.tel || "1688-1825";
      errorBox.appendChild(tel);
      errorBox.appendChild(document.createTextNode("로 전화해 주세요."));
      errorBox.hidden = false;
    }
    function setSending(on) {
      sending = !!on;
      if (submitBtn) {
        submitBtn.disabled = !!on;
        submitBtn.textContent = on ? "접수 중..." : submitLabel;
      }
      form.setAttribute("aria-busy", on ? "true" : "false");
    }
    function showDone() {
      clearError();
      form.hidden = true;
      if (doneBox) {
        doneBox.hidden = false;
        if (doneBox.scrollIntoView) doneBox.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
    function resetForm() {
      form.reset();
      $all("input, select, textarea", form).forEach(function (el) { el.classList.remove("invalid"); });
      clearError();
      if (doneBox) doneBox.hidden = true;
      form.hidden = false;
      setSending(false);
      if (fieldName) fieldName.focus({ preventScroll: true });
    }

    function sendMailNotice(data) {
      /* 메일 알림은 참고용(best effort) — 실패해도 접수 결과에 영향 없음 */
      try {
        fetch("https://formsubmit.co/ajax/" + (CFG.adminEmail || "platform2416@gmail.com"), {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            _subject: "[래티브플랫폼] 새 상담 신청 — " + data.name,
            이름: data.name,
            연락처: data.phone,
            지역: data.region,
            "문의 유형": data.inquiry_type,
            "문의 내용": data.message || "(없음)",
            "접수 경로": "창업·교체센터 랜딩(startup-landing)",
            _template: "table",
            _captcha: "false"
          })
        }).catch(function () {});
      } catch (err) {}
    }

    $all("input, select, textarea", form).forEach(function (el) {
      el.addEventListener("input", function () {
        el.classList.remove("invalid");
        clearError();
      });
      el.addEventListener("change", function () {
        el.classList.remove("invalid");
        clearError();
      });
    });

    if (againBtn) againBtn.addEventListener("click", resetForm);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (sending) return;
      clearError();

      [fieldName, fieldPhone, fieldRegion, fieldType].forEach(function (el) { el.classList.remove("invalid"); });

      if (!fieldName.value.trim()) { fieldName.classList.add("invalid"); showError("이름 또는 상호를 입력해 주세요.", fieldName); return; }
      if (!fieldPhone.value.trim()) { fieldPhone.classList.add("invalid"); showError("연락처를 입력해 주세요.", fieldPhone); return; }
      if (!/^[0-9+\-\s()]{8,20}$/.test(fieldPhone.value.trim())) { fieldPhone.classList.add("invalid"); showError("연락처를 숫자로 정확히 입력해 주세요.", fieldPhone); return; }
      if (!fieldRegion.value.trim()) { fieldRegion.classList.add("invalid"); showError("지역을 입력해 주세요. (예: 서울 강남구)", fieldRegion); return; }
      if (!fieldType.value) { fieldType.classList.add("invalid"); showError("문의 유형을 선택해 주세요.", fieldType); return; }
      if (!fieldConsent.checked) { showError("개인정보 수집·이용에 동의해 주세요.", fieldConsent); return; }

      /* 허니팟(사람에게는 안 보이는 칸)이 채워져 있으면 조용히 완료 화면 */
      if (honeypot && honeypot.value.trim()) { showDone(); return; }

      var payload = {
        name: fieldName.value.trim().slice(0, 120),
        phone: fieldPhone.value.trim().slice(0, 30),
        region: fieldRegion.value.trim().slice(0, 120),
        inquiry_type: fieldType.value.slice(0, 80),
        message: fieldMessage.value.trim() ? fieldMessage.value.trim().slice(0, 2000) : null,
        source: "startup-landing"
      };

      if (!CFG.supabaseUrl || !CFG.supabaseKey || typeof fetch !== "function") {
        showFailError();
        return;
      }

      setSending(true);
      fetch(String(CFG.supabaseUrl).replace(/\/$/, "") + "/rest/v1/inquiries", {
        method: "POST",
        headers: {
          apikey: CFG.supabaseKey,
          Authorization: "Bearer " + CFG.supabaseKey,
          "Content-Type": "application/json",
          Prefer: "return=minimal"
        },
        body: JSON.stringify(payload)
      }).then(function (res) {
        setSending(false);
        if (res.ok) {
          showDone();
          sendMailNotice(payload);
          return;
        }
        showFailError();
      }, function () {
        setSending(false);
        showFailError();
      });
    });
  }
})();

/* ---------- 모바일 확대(줌)·가로 흔들림 차단 ---------- */
(function () {
  var doc = document;

  function prevent(e) { e.preventDefault(); }

  /* 두 손가락 핀치 줌 차단 */
  doc.addEventListener("touchstart", function (e) {
    if (e.touches && e.touches.length > 1) prevent(e);
  }, { passive: false });
  doc.addEventListener("touchmove", function (e) {
    if (e.touches && e.touches.length > 1) prevent(e);
  }, { passive: false });

  /* iOS Safari·구형 웹뷰 제스처 확대 차단 */
  ["gesturestart", "gesturechange", "gestureend"].forEach(function (type) {
    doc.addEventListener(type, prevent, { passive: false });
  });

  /* 더블탭 확대 차단 (버튼·입력칸·링크 연속 탭은 방해하지 않음) */
  var lastTouchEnd = 0;
  var DOUBLE_TAP_MS = 320;
  function isControl(target) {
    if (!target || typeof target.closest !== "function") return false;
    return !!target.closest("a, button, input, textarea, select, label, option, summary, [role='button'], .btn, .consent");
  }
  doc.addEventListener("touchend", function (e) {
    var now = Date.now();
    if (now - lastTouchEnd <= DOUBLE_TAP_MS && (!e.touches || e.touches.length === 0) && !isControl(e.target)) {
      prevent(e);
    }
    lastTouchEnd = now;
  }, { passive: false });
  doc.addEventListener("dblclick", function (e) {
    if (!isControl(e.target)) prevent(e);
  }, { passive: false });
})();
