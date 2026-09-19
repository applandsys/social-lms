"use client";
import React, { useEffect, useState } from 'react';
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import DashboardModal from "../components/DashboardModal";
import './marketplace.css';

export default function MarketplacePage() {
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  useEffect(() => {
    const nearMeBtn = document.getElementById('nearMeBtn');
    if (nearMeBtn) {
      nearMeBtn.addEventListener('click', () => {
        if (!navigator.geolocation) {
          alert('Geolocation is not supported by your browser');
          return;
        }

        nearMeBtn.innerHTML = '📍 খুঁজছি...';

        navigator.geolocation.getCurrentPosition(
          async (position) => {
            try {
              const { latitude, longitude } = position.coords;
              const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10&addressdetails=1`);
              const data = await response.json();
              const locationName = data.address?.city || data.address?.state_district || data.address?.town || data.address?.village || data.address?.county || 'অজানা স্থান';
              nearMeBtn.innerHTML = `📍 ${locationName}`;
            } catch (error) {
              console.error('Error fetching location:', error);
              nearMeBtn.innerHTML = '📍 লোকেশন পাওয়া যায়নি';
            }
          },
          (error) => {
            console.error('Geolocation error:', error);
            nearMeBtn.innerHTML = '📍 লোকেশন পাওয়া যায়নি';
          }
        );
      });
    }

    const dashboardBtn = document.getElementById('dashboardBtn');
    if (dashboardBtn) {
      dashboardBtn.addEventListener('click', () => setIsDashboardOpen(true));
    }

    // Add Money Modal Logic
    const addMoneyOverlay = document.getElementById('addMoneyOverlay');
    const addMoneyBtn = document.getElementById('addMoneyBtn');
    const openAddMoneyMain = document.getElementById('openAddMoneyMain');
    const closeAddMoneyBtn = document.getElementById('closeAddMoney');
    const amAmount = document.getElementById('amAmount') as HTMLInputElement;
    const amMobileFields = document.getElementById('amMobileFields');
    const amCardFields = document.getElementById('amCardFields');
    const payTabs = document.querySelectorAll('.pay-tab');
    const amQuick = document.getElementById('amQuick');
    const amForm = document.getElementById('amForm');
    const amProcessing = document.getElementById('amProcessing');
    const amSuccess = document.getElementById('amSuccess');
    const amSubmit = document.getElementById('amSubmit');
    const amDone = document.getElementById('amDone');

    const toBn = (num: number | string) => String(num).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[parseInt(d, 10)]);

    function resetAddMoneyModal() {
      if (amForm) amForm.style.display = 'block';
      if (amProcessing) amProcessing.style.display = 'none';
      if (amSuccess) amSuccess.style.display = 'none';
      if (amAmount) amAmount.value = '';
      document.querySelectorAll('.am-quick button').forEach(b => b.classList.remove('active'));
    }

    function openAddMoney(presetAmount?: string | number) {
      resetAddMoneyModal();
      if (amAmount && presetAmount) amAmount.value = presetAmount.toString();
      if (addMoneyOverlay) addMoneyOverlay.classList.add('show');
    }

    function closeAddMoney() {
      if (addMoneyOverlay) addMoneyOverlay.classList.remove('show');
    }

    if (addMoneyBtn) addMoneyBtn.addEventListener('click', () => openAddMoney());
    if (openAddMoneyMain) openAddMoneyMain.addEventListener('click', () => openAddMoney());
    if (closeAddMoneyBtn) closeAddMoneyBtn.addEventListener('click', closeAddMoney);
    if (addMoneyOverlay) addMoneyOverlay.addEventListener('click', (e) => {
      if (e.target === addMoneyOverlay) closeAddMoney();
    });

    // Payment method tabs
    let selectedMethod = 'bkash';
    payTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        payTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        selectedMethod = (tab as HTMLElement).dataset.method || 'bkash';
        if (selectedMethod === 'card') {
          if (amMobileFields) amMobileFields.classList.remove('show');
          if (amCardFields) amCardFields.classList.add('show');
        } else {
          if (amCardFields) amCardFields.classList.remove('show');
          if (amMobileFields) amMobileFields.classList.add('show');
        }
      });
    });

    // Quick add chips
    if (amQuick) {
      amQuick.innerHTML = ''; // clear previous in case of re-run
      [50, 100, 200, 500, 1000].forEach(amt => {
        const b = document.createElement('button');
        b.textContent = '৳' + toBn(amt);
        b.addEventListener('click', () => {
          if (amAmount) amAmount.value = amt.toString();
          document.querySelectorAll('.am-quick button').forEach(x => x.classList.remove('active'));
          b.classList.add('active');
        });
        amQuick.appendChild(b);
      });
    }

    // Submit logic
    if (amSubmit) {
      amSubmit.addEventListener('click', () => {
        const amt = parseInt(amAmount?.value || '0', 10);
        if (!amt || amt < 10) { alert('সঠিক পরিমাণ লিখুন (সর্বনিম্ন ৳১০)।'); return; }
        
        if (selectedMethod !== 'card') {
          const phone = (document.getElementById('amPhone') as HTMLInputElement)?.value.trim();
          if (!phone) { alert('মোবাইল নম্বর দিন।'); return; }
        } else {
          const cardNum = (document.getElementById('amCardNum') as HTMLInputElement)?.value.trim();
          if (!cardNum) { alert('কার্ড নম্বর দিন।'); return; }
        }

        if (amForm) amForm.style.display = 'none';
        if (amProcessing) amProcessing.style.display = 'flex';

        setTimeout(() => {
          if (amProcessing) amProcessing.style.display = 'none';
          if (amSuccess) {
            amSuccess.style.display = 'block';
            const amSuccessText = document.getElementById('amSuccessText');
            if (amSuccessText) amSuccessText.textContent = '৳' + toBn(amt);
          }
        }, 1500);
      });
    }

    if (amDone) {
      amDone.addEventListener('click', closeAddMoney);
    }

    // Cart Drawer Logic
    const cartDrawer = document.getElementById('cartDrawer');
    const drawerOverlay = document.getElementById('drawerOverlay');
    const cartBtn = document.getElementById('cartBtn');
    const ybCartBtn = document.getElementById('ybCartBtn');
    const closeDrawerBtn = document.getElementById('closeDrawer');

    function openDrawer() {
      if (cartDrawer) cartDrawer.classList.add('show');
      if (drawerOverlay) drawerOverlay.classList.add('show');
    }
    
    function closeDrawer() {
      if (cartDrawer) cartDrawer.classList.remove('show');
      if (drawerOverlay) drawerOverlay.classList.remove('show');
    }

    if (cartBtn) cartBtn.addEventListener('click', openDrawer);
    if (ybCartBtn) ybCartBtn.addEventListener('click', openDrawer);
    if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeDrawer);
    if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

    // Post Ad Modal Logic
    const postAdOverlay = document.getElementById('postAdOverlay');
    const postAdBtn = document.getElementById('postAdBtn');
    const closePostAdBtn = document.getElementById('closePostAd');

    function openPostAd() {
      if (postAdOverlay) postAdOverlay.classList.add('show');
      
      // Select the 'new' tab by default
      document.querySelectorAll('.post-tab').forEach(t => t.classList.remove('active'));
      const tabNew = document.querySelector('.post-tab[data-tab="new"]');
      if (tabNew) tabNew.classList.add('active');
      
      const tabNewContent = document.getElementById('tabNew');
      if (tabNewContent) {
        document.querySelectorAll('.post-tab-content').forEach(c => c.classList.remove('active'));
        tabNewContent.classList.add('active');
      }
    }

    if (postAdBtn) postAdBtn.addEventListener('click', openPostAd);
    if (closePostAdBtn) closePostAdBtn.addEventListener('click', () => {
      if (postAdOverlay) postAdOverlay.classList.remove('show');
    });
    if (postAdOverlay) {
      postAdOverlay.addEventListener('click', (e) => {
        if (e.target === postAdOverlay) postAdOverlay.classList.remove('show');
      });
    }

    // Add tab switching logic for Post Ad Modal
    document.querySelectorAll('.post-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const name = (tab as HTMLElement).dataset.tab;
        
        // Update tab buttons
        document.querySelectorAll('.post-tab').forEach(t => t.classList.toggle('active', (t as HTMLElement).dataset.tab === name));
        
        // Update tab contents
        const contentIdMap: Record<string, string> = {
          'new': 'tabNew',
          'running': 'tabRunning',
          'offers': 'tabOffers',
          'expired': 'tabExpired',
          'viewers': 'tabViewers',
          'admin': 'tabAdminReview',
          'dash': 'tabDash'
        };
        
        Object.entries(contentIdMap).forEach(([tabName, id]) => {
          const el = document.getElementById(id);
          if (el) el.classList.toggle('active', name === tabName);
        });
      });
    });

    // Dynamic Marketplace Categories for Post Ad Modal
    const fetchMarketplaceCategories = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_PATH || 'http://localhost:8000/api'}/categories/marketplace`);
        if (res.ok) {
          const categories = await res.json();
          const grid = document.getElementById('pfCatGrid');
          if (grid) {
            grid.innerHTML = ''; // Clear hardcoded HTML
            categories.forEach((cat: any) => {
              const div = document.createElement('div');
              div.className = 'cat-select-item';
              div.dataset.cat = cat.id; // Or cat.name
              
              const iconUrl = cat.icon || '📦';
              const isUrl = iconUrl.startsWith('http');
              
              if (isUrl) {
                div.innerHTML = `<img src="${iconUrl}" alt="${cat.name}" style="width:24px;height:24px;object-fit:cover;border-radius:4px;margin-right:6px;" />${cat.name}`;
              } else {
                div.innerHTML = `<span class="em">${iconUrl}</span>${cat.name}`;
              }
              
              div.addEventListener('click', () => {
                document.querySelectorAll('.cat-select-item').forEach(x => x.classList.remove('sel'));
                div.classList.add('sel');
              });
              
              grid.appendChild(div);
            });
          }
        }
      } catch (err) {
        console.error('Failed to fetch marketplace categories for modal', err);
      }
    };
    
    fetchMarketplaceCategories();

    // Dynamic Locations for Post Ad Modal
    const API_BASE = process.env.NEXT_PUBLIC_PATH || 'http://localhost:8000/api';
    
    const pfDiv = document.getElementById('pfDivision') as HTMLSelectElement;
    const pfDist = document.getElementById('pfDistrict') as HTMLSelectElement;
    const pfUpazila = document.getElementById('pfUpazila') as HTMLSelectElement;
    const pfThana = document.getElementById('pfThana') as HTMLSelectElement;

    if (pfDiv && pfDist && pfUpazila && pfThana) {
      // 1. Fetch Divisions
      fetch(`${API_BASE}/locations/divisions`)
        .then(res => res.json())
        .then(data => {
          pfDiv.innerHTML = '<option value="">বিভাগ বাছাই করুন</option>';
          data.forEach((d: any) => {
            const opt = document.createElement('option');
            opt.value = d.bn_name;
            opt.dataset.id = d.id;
            opt.textContent = d.bn_name;
            pfDiv.appendChild(opt);
          });
        }).catch(err => console.error("Error fetching divisions", err));

      // 2. On Division Change
      pfDiv.addEventListener('change', (e: any) => {
        const selOpt = pfDiv.options[pfDiv.selectedIndex];
        const divId = selOpt.dataset.id;
        pfDist.innerHTML = '<option value="">আগে বিভাগ বাছাই করুন</option>';
        pfUpazila.innerHTML = '<option value="">আগে জেলা বাছাই করুন</option>';
        pfThana.innerHTML = '<option value="">আগে উপজেলা বাছাই করুন</option>';
        pfDist.disabled = true;
        pfUpazila.disabled = true;
        pfThana.disabled = true;

        if (divId) {
          fetch(`${API_BASE}/locations/districts/${divId}`)
            .then(res => res.json())
            .then(data => {
              pfDist.innerHTML = '<option value="">জেলা বাছাই করুন</option>';
              data.forEach((d: any) => {
                const opt = document.createElement('option');
                opt.value = d.bn_name;
                opt.dataset.id = d.id;
                opt.textContent = d.bn_name;
                pfDist.appendChild(opt);
              });
              pfDist.disabled = false;
            }).catch(err => console.error("Error fetching districts", err));
        }
      });

      // 3. On District Change
      pfDist.addEventListener('change', (e: any) => {
        const selOpt = pfDist.options[pfDist.selectedIndex];
        const distId = selOpt.dataset.id;
        pfUpazila.innerHTML = '<option value="">আগে জেলা বাছাই করুন</option>';
        pfThana.innerHTML = '<option value="">আগে উপজেলা বাছাই করুন</option>';
        pfUpazila.disabled = true;
        pfThana.disabled = true;

        if (distId) {
          fetch(`${API_BASE}/locations/upazilas/${distId}`)
            .then(res => res.json())
            .then(data => {
              pfUpazila.innerHTML = '<option value="">উপজেলা বাছাই করুন</option>';
              data.forEach((d: any) => {
                const opt = document.createElement('option');
                opt.value = d.bn_name;
                opt.dataset.id = d.id;
                opt.textContent = d.bn_name;
                pfUpazila.appendChild(opt);
              });
              pfUpazila.disabled = false;
            }).catch(err => console.error("Error fetching upazilas", err));
        }
      });

      // 4. On Upazila Change
      pfUpazila.addEventListener('change', (e: any) => {
        const selOpt = pfUpazila.options[pfUpazila.selectedIndex];
        const upaId = selOpt.dataset.id;
        pfThana.innerHTML = '<option value="">আগে উপজেলা বাছাই করুন</option>';
        pfThana.disabled = true;

        if (upaId) {
          fetch(`${API_BASE}/locations/unions/${upaId}`)
            .then(res => res.json())
            .then(data => {
              pfThana.innerHTML = '<option value="">থানা/ইউনিয়ন বাছাই করুন</option>';
              data.forEach((d: any) => {
                const opt = document.createElement('option');
                opt.value = d.bn_name;
                opt.dataset.id = d.id;
                opt.textContent = d.bn_name;
                pfThana.appendChild(opt);
              });
              pfThana.disabled = false;
            }).catch(err => console.error("Error fetching unions", err));
        }
      });
    }

  }, []);

  return (
    <div className="min-h-screen bg-[#f9fafb] dark:bg-[#18191a] text-gray-900 dark:text-gray-100 font-sans">
      <Navbar />
      <main className="pt-16 w-full flex justify-between gap-[20px] px-0">
        <div className="shrink-0">
          <Sidebar />
        </div>
        <div suppressHydrationWarning className="flex-1 min-w-0 py-6 px-4 md:px-8 max-w-7xl mx-auto flex flex-col gap-[30px] marketplace-container" dangerouslySetInnerHTML={{ __html: `

<div class="top-strip">🎉 প্রথম কেনাকাটায় পাবেন <b>৳২০ বোনাস পয়েন্ট</b> — এখনই যোগ দিন</div>

<header>
  <div class="header-inner">
    <div class="row1">
      <div class="brand"><span class="mark"></span>পয়েন্ট বাজার</div>
      <div class="header-actions">
        <span id="totalCountChip" style="display:none;">০</span>
        <div class="balance-chip">
          <span class="coin-ic">💰</span>
          <span>
            <span class="bc-label">ব্যালেন্স</span>
            <span class="bc-val" id="balanceChip">৳ ০</span>
          </span>
        </div>
        <button class="icon-btn add-money-btn" id="addMoneyBtn">➕ টাকা যোগ করুন</button>
        <button class="icon-btn" id="cartBtn">🛒 কার্ট<span class="badge-count" id="cartBadge" style="display:none;">0</span></button>
      </div>
      <div class="post-ad-wrap">
        <button class="icon-btn post-ad-btn" id="postAdBtn">📢 পোস্ট করুন</button>
      </div>
    </div>
    <div class="yellow-bar-wrap">
      <div class="yellow-tools-bar">
        <div class="yb-cat-wrap">
          <button type="button" class="yb-cat-btn" id="ybCatBtn">☰ ক্যাটাগরি</button>
          <div class="yb-cat-dropdown" id="ybCatDropdown"></div>
        </div>
        <div class="yb-searchbar">
          <select class="yb-cat-select" id="ybCatSelect" aria-label="ক্যাটাগরি বাছাই করুন"></select>
          <span class="yb-divider"></span>
          <input type="text" id="ybSearchInput" placeholder="পণ্য খুঁজুন..." autocomplete="off">
          <button type="button" class="yb-search-btn" id="ybSearchBtn" aria-label="খুঁজুন">🔍</button>
        </div>
        <button type="button" class="icon-btn near-me-btn yb-location-btn" id="nearMeBtn">📍 আমার লোকেশন</button>
        <button type="button" class="icon-btn yb-location-btn" id="dashboardBtn">👤 আমার ড্যাশবোর্ড</button>
        <div class="yb-icons">
          <button type="button" class="yb-icon-btn" id="ybViewedBtn" title="সাম্প্রতিক দেখা পণ্য">⇄</button>
          <button type="button" class="yb-icon-btn" id="ybWishlistBtn" title="পছন্দের তালিকা">♡</button>
          <button type="button" class="yb-icon-btn" id="ybCartBtn" title="কার্ট"><span>🛍️</span><span class="badge-count" id="ybCartBadge" style="display:none;">0</span></button>
        </div>
      </div>
      <div class="row2" id="catMenu"></div>
    </div>
  </div>
</header>

<div class="wrap">

  <!-- ============ SHOP VIEW ============ -->
  <div id="shopView">

    <div class="wallet">
      <div class="wallet-card">
        <div class="wallet-label">🪙 বর্তমান পয়েন্ট ব্যালেন্স</div>
        <div class="points-row"><span class="points-num" id="pointsNumDisplay">২০০</span><span class="points-unit">পয়েন্ট</span></div>
        <div class="equals">💵 এর মূল্যমান — <b id="pointsTakaDisplay">৳ ২০</b></div>
        <div class="rate-note">ℹ️ রেট: ১০ পয়েন্ট = ১ টাকা। প্রতিটি পণ্যের সাথে কত টাকা যোগ করলে সেটি কেনা যাবে তা আলাদাভাবে দেখানো আছে।</div>
      </div>
      <div class="topup-box">
        <label>💳 আপনার যোগ করা টাকা</label>
        <div class="added-amount" id="addedAmountDisplay">৳ ০</div>
        <div class="total-cap-card">
          <span class="total-cap-icon">🛍️</span>
          <div class="total-cap-info">
            <span class="total-cap-text">পয়েন্ট থেকে আপনার অ্যাকাউন্টে আছে <span class="total-cap-value" id="totalCap">৳ ২০</span>। আরও টাকা যোগ করুন।</span>
          </div>
        </div>
        <button class="add-money-main-btn" id="openAddMoneyMain">➕ মোবাইল ব্যাংকিং / কার্ড দিয়ে টাকা লোড করুন</button>
        <div class="quick-add" id="quickAdd"></div>
      </div>
    </div>

    <div class="feat-carousel-wrap">
      <div class="category-title">স্লাইডে ফিচার্ড পণ্য</div>
      <div class="feat-carousel">
        <div class="feat-track" id="featCarouselTrack"></div>
      </div>
      <div class="slider-dots" id="featCarouselDots"></div>
    </div>

    <div class="category-title">সাম্প্রতিক পোস্ট — স্লাইড হতে থাকবে, ক্লিক করলে বিস্তারিত দেখাবে</div>
    <div class="featured-section" id="featuredSection">
      <div class="bento-strip" id="bentoGrid"></div>
    </div>


    <div class="browse-cat-section">
      <div class="bcs-wrap">
        <div class="bcs-intro">
          <div class="bcs-title">সব ক্যাটাগরি<br>ঘুরে দেখুন</div>
          <div class="bcs-sub">পছন্দের ক্যাটাগরি বেছে নিন — সাথে সাথে দেখুন সেই ক্যাটাগরির সব পোস্ট</div>
        </div>
        <div class="bcs-rail-wrap">
          <div class="bcs-rail" id="browseCatGrid"></div>
        </div>
      </div>
    </div>

    <div class="near-me-banner" id="nearMeBanner">
      <span id="nearMeBannerText">📍 আপনার এলাকা অনুযায়ী দেখানো হচ্ছে</span>
      <button type="button" id="clearNearMeBtn">✕ সব পণ্য দেখুন</button>
    </div>

    <div class="section-head">
      <h2 id="catalogTitle"></h2>
    </div>

    <div id="catalog"></div>
  </div>

  <!-- ============ CHECKOUT VIEW ============ -->
  <div id="checkoutView">
    <span class="back-link" id="backToShop">← শপে ফিরে যান</span>
    <h2>চেকআউট</h2>
    <div class="checkout-grid">
      <div class="co-card">
        <h3>অর্ডার সামারি</h3>
        <div id="orderLines"></div>
        <div class="co-total"><span>সর্বমোট (ছাড় ও পয়েন্টের পর)</span><span id="orderTotal">৳ ০</span></div>
      </div>
      <div class="co-card">
        <div class="co-head-row">
          <h3 style="margin:0;">ডেলিভারি তথ্য</h3>
          <span class="edit-toggle" id="custEditToggle">✏️ এডিট করুন</span>
        </div>
        <div style="font-size:11.5px; color:var(--muted); margin:-8px 0 12px;">আপনার প্রোফাইল থেকে তথ্য স্বয়ংক্রিয়ভাবে দেওয়া হয়েছে — প্রয়োজনে "এডিট করুন" চেপে বদলে নিন।</div>
        <div class="field"><label>পুরো নাম</label><input type="text" placeholder="আপনার নাম" id="custName" readonly></div>
        <div class="field"><label>ফোন নম্বর</label><input type="text" placeholder="017XXXXXXXX" id="custPhone" readonly></div>

        <div class="gift-box">
          <label class="pay-option-row"><input type="checkbox" id="custIsGift"><span>🎁 এটি উপহার হিসেবে পাঠাচ্ছি (অন্য কারো জন্য অর্ডার)</span></label>
          <div class="field" id="custGiftRecipientWrap" style="display:none; margin-top:10px;">
            <label>প্রাপকের নাম</label>
            <input type="text" placeholder="যাকে উপহার পাঠাচ্ছেন তার নাম" id="custGiftRecipient">
          </div>
        </div>

        <div class="field">
          <label>কুরিয়ার সার্ভিস</label>
          <select id="custCourier">
            <option value="সুন্দরবন">সুন্দরবন</option>
            <option value="এসএ পরিবহন">এসএ পরিবহন</option>
            <option value="পাঠাও কুরিয়ার">পাঠাও কুরিয়ার</option>
            <option value="স্টেডফাস্ট">স্টেডফাস্ট</option>
            <option value="অন্যান্য">অন্যান্য</option>
          </select>
        </div>
        <div class="field" id="custCourierOtherWrap" style="display:none;">
          <label>কুরিয়ারের নাম লিখুন</label>
          <input type="text" placeholder="কুরিয়ার সার্ভিসের নাম" id="custCourierOther">
        </div>

        <div class="addr-grid">
          <div class="field"><label>বিভাগ</label>
            <select id="custDivision" disabled>
              <option>ঢাকা</option><option>চট্টগ্রাম</option><option>রাজশাহী</option><option>খুলনা</option>
              <option>বরিশাল</option><option>সিলেট</option><option>রংপুর</option><option>ময়মনসিংহ</option>
            </select>
          </div>
          <div class="field"><label>জেলা</label><select id="custDistrict" disabled><option value="">আগে বিভাগ বাছাই করুন</option></select></div>
          <div class="field"><label>উপজেলা</label><select id="custUpazila" disabled><option value="">আগে জেলা বাছাই করুন</option></select></div>
          <div class="field"><label>থানা</label><select id="custThana" disabled><option value="">আগে উপজেলা বাছাই করুন</option></select></div>
          <div class="field"><label>গ্রাম/মহল্লা</label><input type="text" placeholder="গ্রাম বা মহল্লার নাম" id="custVillage" readonly></div>
          <div class="field"><label>বাসা নম্বর</label><input type="text" placeholder="বাসা/রোড নম্বর" id="custHouse" readonly></div>
        </div>

        <div class="field">
          <label>ডেলিভারি চার্জ (কুরিয়ার এলাকা)</label>
          <div class="pay-methods">
            <label><input type="radio" name="codZone" value="80" checked> ঢাকার মধ্যে — ৳৮০</label>
            <label><input type="radio" name="codZone" value="120"> ঢাকার বাইরে — ৳১২০</label>
          </div>
        </div>

        <div class="field">
          <label>ডেলিভারি চার্জ কীভাবে পরিশোধ করবেন</label>
          <div class="pay-methods">
            <label><input type="radio" name="deliveryPayType" value="cod" checked> 💵 ক্যাশ অন ডেলিভারি</label>
            <label><input type="radio" name="deliveryPayType" value="advance"> ⚡ অগ্রিম পরিশোধ (Advance)</label>
          </div>
          <div style="font-size:11.5px; color:var(--muted); margin-top:6px;">ক্যাশ অন ডেলিভারি বাছাই করলে সম্পূর্ণ বিল ডেলিভারির সময় নগদে পরিশোধ করবেন। অগ্রিম বাছাই করলে বিল এখনই বিকাশ/নগদ/কার্ডে পরিশোধ করতে হবে।</div>
        </div>

        <div class="field">
          <label>কীভাবে পরিশোধ করবেন</label>
          <label class="pay-option-row">
            <input type="checkbox" id="useWallet">
            <span>ওয়ালেট ব্যালেন্স দিয়ে পরিশোধ করুন <b id="walletAvailTxt">(উপলব্ধ ৳০)</b></span>
          </label>
          <label class="pay-option-row" id="usePointsRow">
            <input type="checkbox" id="usePoints">
            <span>পয়েন্ট দিয়ে পরিশোধ করুন <b id="pointsAvailTxt">(উপলব্ধ ৳০)</b></span>
          </label>
          <div class="pay-breakdown" id="payBreakdown"></div>
        </div>

        <div class="field" id="remainingPayWrap">
          <label>বাকি টাকা পরিশোধের মাধ্যম</label>
          <div class="pay-methods">
            <label><input type="radio" name="pay" checked> বিকাশ</label>
            <label><input type="radio" name="pay"> নগদ</label>
            <label><input type="radio" name="pay"> কার্ড</label>
          </div>
        </div>
        <div class="field">
          <label class="pay-option-row" style="align-items:flex-start;">
            <input type="checkbox" id="agreeTerms" style="margin-top:3px;">
            <span>আমি সব জেনে বুঝে পেমেন্ট করছি — <a href="#" id="viewTermsLink" style="color:var(--gold); font-weight:600; text-decoration:underline;">শর্তাবলী পড়ুন</a></span>
          </label>
        </div>
        <button class="place-order" id="placeOrderBtn">অর্ডার নিশ্চিত করুন</button>
      </div>
    </div>
  </div>

  <!-- ============ SUCCESS VIEW ============ -->
  <div id="successView" style="display:none;">
    <div class="success-box">
      <div class="tick">✅</div>
      <h2>অর্ডার সম্পন্ন হয়েছে!</h2>
      <p>আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে। শীঘ্রই যোগাযোগ করা হবে।</p>
      <button id="continueShoppingBtn">শপিং চালিয়ে যান</button>
    </div>
  </div>


</div>

<!-- Product detail modal -->
<div class="overlay" id="overlay">
  <div class="modal">
    <button class="close" id="closeModal">✕</button>
    <div class="gallery">
      <div class="main-image" id="mainImage">🎧</div>
      <div class="thumbs" id="thumbRow"></div>
    </div>
    <div class="mbody">
      <h3 id="mName">পণ্যের নাম</h3>
      <div class="desc" id="mDesc">বিবরণ...</div>
      <div class="video-box" id="mVideoBox" style="display:none;">
        <div class="pf-section-label" style="margin:0 0 8px;">🎥 প্রোডাক্ট ভিডিও</div>
        <div class="video-frame-wrap" id="mVideoFrame"></div>
      </div>
      <div class="spec-grid">
        <div class="spec"><div class="k">সাইজ</div><div class="v" id="mSize">-</div></div>
        <div class="spec"><div class="k">ব্যবহার</div><div class="v" id="mUsage">-</div></div>
        <div class="spec"><div class="k">মান</div><div class="v" id="mQuality">-</div></div>
        <div class="spec"><div class="k">স্টক</div><div class="v" id="mStock">-</div></div>
      </div>
      <div class="breakdown">
        <div class="total" style="border-top:none; margin-top:0; padding-top:0; display:block;"><div id="mPriceLine" style="font-size:14px;"></div></div>
      </div>

      <div class="negotiated-price-card" id="mNegotiatedCard"></div>

      <div class="negotiate-box" id="mNegotiateBox">
        <div class="nb-label">🔻 এই পণ্যে দাম কমানোর সুযোগ আছে — আপনার প্রস্তাবিত দাম লিখে বিক্রেতাকে অনুরোধ পাঠান।</div>
        <div class="nb-row">
          <input type="number" id="mOfferInput" placeholder="আপনার প্রস্তাবিত দাম (৳)">
          <button type="button" class="detail-btn" id="mSendOfferBtn">📩 অনুরোধ পাঠান</button>
        </div>
      </div>

      <div class="offer-color-box" id="mOfferBox" style="display:none;">
        <div class="oc-ic">🏷️</div>
        <div>
          <div class="oc-label">কেন এই অফার</div>
          <div class="oc-text" id="mOfferReason"></div>
        </div>
      </div>
      <div class="status-line" id="mStatus">🔒 আরও ৳৫০ যোগ করুন</div>

      <div class="modal-qty-row">
        <label>পরিমাণ</label>
        <div class="modal-qty-stepper">
          <button type="button" id="mQtyDec">−</button>
          <span id="mQtyVal">১</span>
          <button type="button" id="mQtyInc">+</button>
        </div>
      </div>

      <div class="modal-btn-row">
        <button class="btn-save" id="mSaveBtn">🔖 Save</button>
        <button class="btn-cart" id="mAddCart" style="border:1px solid var(--border);">কার্টে যোগ করুন</button>
        <button class="btn-buy" id="mBuyNow">এখনই কিনুন</button>
      </div>

      <!-- Seller / vendor profile card -->
      <div class="seller-card" id="mSellerCard">
        <div class="seller-top" id="mSellerTop">
          <div class="seller-avatar" id="mSellerAvatar">🧑</div>
          <div>
            <div class="seller-name" id="mSellerName">বিক্রেতার নাম</div>
            <div class="seller-id" id="mSellerId">ID: —</div>
          </div>
          <div class="seller-rating-chip" id="mSellerRating">⭐ ৪.৮</div>
        </div>

        <button type="button" class="follow-seller-btn" id="mFollowBtn">☆ Follow Seller</button>
        <button type="button" class="like-page-btn" id="mLikeBtn">👍 পেজ লাইক করুন</button>

        <div class="seller-btn-row">
          <div class="seller-btn" data-sp="posts"><span class="em">🗂️</span>আগের পোস্ট</div>
          <div class="seller-btn" data-sp="reviews"><span class="em">📝</span>রিভিউ</div>
          <div class="seller-btn" data-sp="ratings"><span class="em">⭐</span>রেটিং</div>
          <div class="seller-btn" data-sp="response"><span class="em">⚡</span>রেসপন্স</div>
          <div class="seller-btn seller-btn-report" data-sp="report" id="mReportBtn"><span class="em">🚩</span>রিপোর্ট করুন</div>
        </div>

        <div class="seller-contact-row">
          <div class="whatsapp-chip" id="mWhatsappChip">📞 হোয়াটসঅ্যাপ: <span id="mWhatsappMasked">••• •••</span></div>
          <button type="button" class="msg-modern-btn" id="mMsgBtn" title="মেসেজ পাঠান"><span class="mm-ic">💬</span><span class="mm-txt">মেসেজ পাঠান</span></button>
          <a class="fb-icon-btn" id="mFbBtn" title="ফেসবুক প্রোফাইল" href="#" target="_blank" rel="noopener">📘</a>
        </div>

        <div class="seller-profile-panel" id="mSellerPanel">
          <div class="sp-tabs">
            <div class="sp-tab active" data-sptab="posts">আগের পোস্ট</div>
            <div class="sp-tab" data-sptab="reviews">রিভিউ</div>
            <div class="sp-tab" data-sptab="ratings">রেটিং</div>
            <div class="sp-tab" data-sptab="response">রেসপন্স</div>
          </div>
          <div class="sp-panel active" id="spPosts"></div>
          <div class="sp-panel" id="spReviews"></div>
          <div class="sp-panel" id="spRatings"></div>
          <div class="sp-panel" id="spResponse"></div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- Vendor / seller profile — compact page, opens like product-details (not a full separate page) -->
<div class="overlay" id="vendorOverlay">
  <div class="modal vendor-page-modal">
    <button type="button" class="close" id="backFromVendor">✕</button>

    <div class="vendor-hero">
      <div class="vendor-hero-avatar" id="vSellerAvatar">🧑</div>
      <div class="vendor-hero-info">
        <div class="vendor-hero-name" id="vSellerName">বিক্রেতার নাম</div>
        <div class="vendor-hero-id" id="vSellerId">ID: —</div>
        <div class="vendor-hero-rating" id="vSellerRating">⭐ ৪.৮</div>
      </div>
      <button type="button" class="report-vendor-btn" id="vReportBtn">🚩 রিপোর্ট করুন</button>
      <button type="button" class="follow-seller-btn" id="vFollowBtn">☆ Follow Seller</button>
      <button type="button" class="like-page-btn" id="vLikeBtn">👍 পেজ লাইক করুন</button>

      <div class="vendor-contact-row">
        <div class="whatsapp-chip" id="vWhatsappChip">📞 হোয়াটসঅ্যাপ: <span id="vWhatsappMasked">••• •••</span></div>
        <button type="button" class="msg-modern-btn" id="vMsgBtn" title="মেসেজ পাঠান"><span class="mm-ic">💬</span><span class="mm-txt">পার্সোনাল মেসেজ পাঠান</span></button>
        <a class="fb-icon-btn" id="vFbBtn" title="ফেসবুক প্রোফাইল" href="#" target="_blank" rel="noopener">📘</a>
      </div>

      <div class="vendor-stats-row" id="vStatsRow">
        <div class="seller-btn" data-sp="posts"><span class="em">🗂️</span>আগের পোস্ট</div>
        <div class="seller-btn" data-sp="reviews"><span class="em">📝</span>রিভিউ</div>
        <div class="seller-btn" data-sp="ratings"><span class="em">⭐</span>রেটিং</div>
        <div class="seller-btn" data-sp="response"><span class="em">⚡</span>রেসপন্স</div>
      </div>
    </div>

    <div class="vendor-panel">
      <div class="sp-tabs">
        <div class="sp-tab active" data-sptab="posts">আগের পোস্ট</div>
        <div class="sp-tab" data-sptab="reviews">রিভিউ</div>
        <div class="sp-tab" data-sptab="ratings">রেটিং</div>
        <div class="sp-tab" data-sptab="response">রেসপন্স</div>
      </div>
      <div class="sp-panel active" id="vpPosts"></div>
      <div class="sp-panel" id="vpReviews"></div>
      <div class="sp-panel" id="vpRatings"></div>
      <div class="sp-panel" id="vpResponse"></div>
    </div>
  </div>
</div>

<!-- Category page (opens like the product-details view, shows all posts under a category) -->
<div class="overlay" id="categoryPageOverlay">
  <div class="modal cat-page-modal">
    <button class="close" id="closeCategoryPage">✕</button>
    <div class="cat-page-head">
      <div class="cat-page-icon" id="cpIcon">🗂️</div>
      <div>
        <div class="cat-page-title" id="cpTitle">ক্যাটাগরি</div>
        <div class="cat-page-sub" id="cpSub">০টি পোস্ট পাওয়া গেছে</div>
      </div>
    </div>
    <div class="product-grid" id="cpGrid"></div>
  </div>
</div>

<!-- Add Money modal -->
<div class="overlay" id="addMoneyOverlay">
  <div class="modal" style="max-width:420px;">
    <button class="close" id="closeAddMoney">✕</button>
    <div style="padding:26px 24px;">

      <div id="amForm">
        <h3 style="margin:0 0 4px;">অ্যাকাউন্টে টাকা যোগ করুন</h3>
        <div style="font-size:12.5px; color:var(--muted); margin-bottom:18px;">মোবাইল ব্যাংকিং বা কার্ড থেকে টাকা লোড করুন — সাথে সাথে আপনার ব্যালেন্সে যোগ হয়ে যাবে।</div>

        <label style="font-size:12.5px; font-weight:600; color:var(--muted); display:block; margin-bottom:8px;">মাধ্যম বাছাই করুন</label>
        <div class="pay-tabs" id="payTabs">
          <div class="pay-tab active" data-method="bkash"><span class="em">📱</span>বিকাশ</div>
          <div class="pay-tab" data-method="nagad"><span class="em">📱</span>নগদ</div>
          <div class="pay-tab" data-method="rocket"><span class="em">📱</span>রকেট</div>
          <div class="pay-tab" data-method="card"><span class="em">💳</span>কার্ড</div>
        </div>

        <label style="font-size:12.5px; font-weight:600; color:var(--muted); display:block; margin-bottom:8px;">পরিমাণ (৳)</label>
        <div class="field"><input type="number" id="amAmount" placeholder="যেমন: ১০০" min="10"></div>
        <div class="am-quick" id="amQuick"></div>

        <div class="am-fields show" id="amMobileFields">
          <div class="field"><label>মোবাইল নম্বর</label><input type="text" id="amPhone" placeholder="017XXXXXXXX"></div>
          <div class="field"><label>পিন</label><input type="password" id="amPin" placeholder="••••"></div>
        </div>
        <div class="am-fields" id="amCardFields">
          <div class="field"><label>কার্ড নম্বর</label><input type="text" id="amCardNum" placeholder="XXXX XXXX XXXX XXXX"></div>
          <div style="display:flex; gap:10px;">
            <div class="field" style="flex:1;"><label>মেয়াদ</label><input type="text" id="amExpiry" placeholder="MM/YY"></div>
            <div class="field" style="flex:1;"><label>CVV</label><input type="text" id="amCvv" placeholder="123"></div>
          </div>
        </div>

        <button class="place-order" id="amSubmit">টাকা লোড করুন</button>
      </div>

      <div class="am-processing" id="amProcessing">
        <div class="spinner"></div>
        <div style="font-size:13.5px; color:var(--muted);">পেমেন্ট প্রসেস হচ্ছে...</div>
      </div>

      <div class="am-success" id="amSuccess">
        <div style="font-size:44px;">✅</div>
        <h3 style="margin:12px 0 4px;">সফলভাবে টাকা যোগ হয়েছে!</h3>
        <div style="font-size:13.5px; color:var(--muted); margin-bottom:16px;"><span id="amSuccessText"></span> আপনার অ্যাকাউন্টে যোগ হয়েছে।</div>
        <button class="place-order" id="amDone">ঠিক আছে</button>
      </div>

    </div>
  </div>
</div>

<!-- Cart drawer -->
<div class="drawer-overlay" id="drawerOverlay"></div>
<div class="drawer" id="cartDrawer">
  <div class="drawer-head"><h3>আপনার কার্ট</h3><button id="closeDrawer">✕</button></div>
  <div class="drawer-list" id="drawerList"></div>
  <div class="drawer-foot">
    <div class="sum sum-strike" id="drawerOriginalRow" style="display:none;"><span>মোট (ছাড়ের আগে)</span><b id="drawerOriginal">৳ ০</b></div>
    <div class="sum sum-save" id="drawerDiscountRow" style="display:none;"><span>🏷️ মোট ডিসকাউন্ট</span><b id="drawerDiscount">− ৳ ০</b></div>
    <div class="sum sum-save" id="drawerOfferRow" style="display:none;"><span>🤝 মোট অফার (বিক্রেতা)</span><b id="drawerOffer">− ৳ ০</b></div>
    <div class="sum sum-final"><span>সর্বমোট</span><b id="drawerSubtotal">৳ ০</b></div>
    <button class="checkout-btn" id="checkoutBtn">✅ অর্ডার কনফার্ম করুন</button>
  </div>
</div>

<!-- Right-side Orders panel: shows quick-order history, can be hidden/shown -->
<div class="orders-panel-overlay" id="ordersPanelOverlay"></div>
<div class="orders-panel" id="ordersPanel">
  <div class="op-head">
    <h3>🧾 আপনার অর্ডারসমূহ</h3>
    <button type="button" id="closeOrdersPanel">✕</button>
  </div>
  <div class="op-list" id="ordersPanelList"></div>
</div>
<button type="button" class="orders-panel-tab" id="ordersPanelTab">🧾 অর্ডার</button>

<!-- Post Ad modal -->
<div class="overlay" id="postAdOverlay">
  <div class="modal post-modal">
    <button class="close" id="closePostAd">✕</button>
    <div class="post-tabs">
      <button class="post-tab" data-tab="dash">📈 বিক্রেতা ড্যাশবোর্ড</button>
      <button class="post-tab active" data-tab="new">➕ নতুন পোস্ট</button>
      <button class="post-tab" data-tab="running">📊 চলমান পোস্ট</button>
      <button class="post-tab" data-tab="offers">🔻 দাম কমানোর অনুরোধ</button>
      <button class="post-tab" data-tab="expired">🔁 মেয়াদ শেষ / রিনিউ</button>
      <button class="post-tab" data-tab="viewers">👀 ভিউয়ার লিস্ট (Excel)</button>
      <button class="post-tab" data-tab="admin">✅ এডমিন অ্যাপ্রুভ/ডিক্লাইন</button>
    </div>

    <!-- TAB 0: Seller dashboard -->
    <div class="post-tab-panel" id="tabDash">
      <div class="seller-dash-grid" id="sellerDashGrid"></div>
      <div id="sellerDashDetail" class="sdash-detail"></div>
    </div>

    <!-- TAB 1: New post form -->
    <div class="post-tab-panel active" id="tabNew">

      <div class="pf-section-label">পণ্যের ক্যাটাগরি বাছাই করুন</div>
      <div class="cat-select-grid" id="pfCatGrid">
        <div class="cat-select-item" data-cat="dress"><span class="em">👗</span>পোশাক</div>
        <div class="cat-select-item" data-cat="shoes"><span class="em">👟</span>জুতা</div>
        <div class="cat-select-item" data-cat="watch"><span class="em">⌚</span>ঘড়ি</div>
        <div class="cat-select-item" data-cat="book"><span class="em">📚</span>বই</div>
        <div class="cat-select-item" data-cat="stationery"><span class="em">✏️</span>স্টেশনারি</div>
        <div class="cat-select-item" data-cat="bag"><span class="em">🎒</span>ব্যাগ</div>
        <div class="cat-select-item" data-cat="electronics"><span class="em">🔌</span>ইলেকট্রনিক্স</div>
        <div class="cat-select-item" data-cat="cosmetics"><span class="em">💄</span>কসমেটিক্স</div>
        <div class="cat-select-item" data-cat="ornaments"><span class="em">💍</span>অলংকার</div>
        <div class="cat-select-item" data-cat="mobile"><span class="em">📱</span>মোবাইল ও ট্যাবলেট</div>
        <div class="cat-select-item" data-cat="computer"><span class="em">💻</span>কম্পিউটার ও ল্যাপটপ</div>
        <div class="cat-select-item" data-cat="camera"><span class="em">📷</span>ক্যামেরা ও গ্যাজেট</div>
        <div class="cat-select-item" data-cat="appliance"><span class="em">🧺</span>হোম অ্যাপ্লায়েন্স</div>
        <div class="cat-select-item" data-cat="toys_baby"><span class="em">🧸</span>খেলনা ও বেবি প্রোডাক্ট</div>
        <div class="cat-select-item" data-cat="sports"><span class="em">⚽</span>স্পোর্টস ও ফিটনেস</div>
        <div class="cat-select-item" data-cat="groceries"><span class="em">🛒</span>মুদি ও খাদ্যপণ্য</div>
        <div class="cat-select-item" data-cat="musical"><span class="em">🎸</span>বাদ্যযন্ত্র</div>
        <div class="cat-select-item" data-cat="health"><span class="em">💊</span>স্বাস্থ্য ও ব্যক্তিগত পরিচর্যা</div>
        <div class="cat-select-item" data-cat="gaming"><span class="em">🎮</span>গেমিং প্রোডাক্ট</div>
        <div class="cat-select-item" data-cat="combo"><span class="em">🧩</span>কম্বো প্রোডাক্ট</div>
        <div class="cat-select-item" data-cat="others"><span class="em">📦</span>অন্যান্য</div>
      </div>

      <div class="pf-section-label">📍 পণ্যের অবস্থান</div>
      <div class="location-grid">
        <div class="field">
          <label>বিভাগ (Division) <span class="required-mark">*</span></label>
          <select id="pfDivision">
            <option value="">বিভাগ বাছাই করুন</option>
            <option>ঢাকা</option><option>চট্টগ্রাম</option><option>রাজশাহী</option><option>খুলনা</option>
            <option>বরিশাল</option><option>সিলেট</option><option>রংপুর</option><option>ময়মনসিংহ</option>
          </select>
        </div>
        <div class="field">
          <label>জেলা (District) <span class="required-mark">*</span></label>
          <select id="pfDistrict" disabled><option value="">আগে বিভাগ বাছাই করুন</option></select>
        </div>
        <div class="field">
          <label>উপজেলা (Upazila) <span class="required-mark">*</span></label>
          <select id="pfUpazila" disabled><option value="">আগে জেলা বাছাই করুন</option></select>
        </div>
        <div class="field">
          <label>থানা (Thana) <span class="required-mark">*</span></label>
          <select id="pfThana" disabled><option value="">আগে উপজেলা বাছাই করুন</option></select>
        </div>
        <div class="field"><label>এলাকা / মহল্লা (ঐচ্ছিক)</label><input type="text" id="pfArea" placeholder="যেমন: সুতিপাড়া বাজার"></div>
      </div>
      <div class="pf-loc-note">বিভাগ বাছাই করলেই জেলা, তারপর উপজেলা ও থানার তালিকা নিজে থেকেই লোড হবে — টাইপ করার দরকার নেই। এই তথ্যের ভিত্তিতেই ক্রেতারা "📍 আমার কাছেই" অপশন থেকে আপনার পণ্যটি খুঁজে পাবেন।</div>

      <div class="pf-section-label">পণ্যের ছবি (সর্বোচ্চ ৪টি)</div>
      <div class="img-upload-grid" id="imgUploadGrid"></div>

      <div class="pf-section-label">মূল তথ্য</div>
      <div class="field">
        <label>পণ্যের শিরোনাম</label>
        <input type="text" id="pfTitle" placeholder="যেমন: নতুন কাতান শাড়ি / স্যামসাং মোবাইল">
        <div class="word-count-note" id="pfTitleCount" style="font-size:11px; color:var(--muted); margin-top:4px; text-align:right;">০ / ১০০ শব্দ</div>
      </div>
      <div class="field">
        <label>পণ্যের বিস্তারিত বিবরণ</label>
        <textarea rows="3" id="pfDetails" placeholder="পণ্য সম্পর্কে বিস্তারিত লিখুন..."></textarea>
        <div class="word-count-note" id="pfDetailsCount" style="font-size:11px; color:var(--muted); margin-top:4px; text-align:right;">০ / ১০০০ শব্দ</div>
      </div>
      <div class="field"><label>🎥 প্রোডাক্ট ভিডিও (YouTube লিংক) — ঐচ্ছিক</label><input type="text" id="pfVideoUrl" placeholder="https://www.youtube.com/watch?v=..."></div>

      <div id="pfDynamicFields"></div>

      <div class="field">
        <label>কন্ডিশন</label>
        <div class="chip-row" id="pfCondition">
          <div class="chip-opt" data-val="নতুন">নতুন</div>
          <div class="chip-opt" data-val="ব্যবহৃত">ব্যবহৃত (Used)</div>
        </div>
      </div>

      <div class="field">
        <label>মান (Quality)</label>
        <div class="chip-row" id="pfQuality">
          <div class="chip-opt" data-val="Wow">🤩 Wow</div>
          <div class="chip-opt" data-val="Good">👍 Good</div>
          <div class="chip-opt" data-val="Medium">👌 Medium</div>
          <div class="chip-opt" data-val="Normal">🙂 Normal / চলে এমন</div>
        </div>
      </div>

      <div class="pf-section-label">দাম</div>
      <div class="price-row">
        <div class="field"><label>নিয়মিত দাম (৳)</label><input type="number" id="pfPrice" placeholder="যেমন: ১০০০"></div>
        <div class="field"><label>অফার প্রাইস (৳) — ঐচ্ছিক</label><input type="number" id="pfOfferPrice" placeholder="ছাড়ে বিক্রি করলে লিখুন"></div>
      </div>
      <div class="field offer-reason-box" id="pfOfferReasonBox">
        <label>🏷️ কী উপলক্ষ্যে এই অফার দিচ্ছেন?</label>
        <textarea rows="2" id="pfOfferReason" placeholder="যেমন: ঈদ অফার, স্টক ক্লিয়ারেন্স, নতুন দোকান উদ্বোধন উপলক্ষ্যে..."></textarea>
      </div>

      <label class="negotiable-check"><input type="checkbox" id="pfNegotiable"> 🔻 দাম কমানোর সুযোগ রাখতে চান? (ক্রেতারা দাম কমানোর অনুরোধ পাঠাতে পারবে)</label>
      <div class="negotiable-note" id="pfNegotiableNote">এই অপশন চালু রাখলে ক্রেতারা তাদের পছন্দমতো একটি দাম লিখে আপনার কাছে অনুরোধ পাঠাতে পারবেন। আপনি "চলমান পোস্ট" ট্যাব থেকে প্রতিটি অনুরোধ দেখে পছন্দ হলে গ্রহণ (Accept) করতে পারবেন — গ্রহণ করার সাথে সাথে সংশ্লিষ্ট ক্রেতা নোটিফিকেশনের মাধ্যমে জানতে পারবেন।</div>

      <div class="pf-section-label">পোস্টের মেয়াদ</div>
      <div class="duration-box" id="durationBox">
        <div class="free-note" id="durationFreeNote">🎁 প্রথম ৭ দিন সম্পূর্ণ ফ্রি চালানো যাবে</div>
        <div class="sub-note" id="durationSubNote">৭ দিন পর পোস্টটি চালিয়ে যেতে চাইলে পয়েন্ট অথবা রিচার্জ করা ব্যালেন্স থেকে টাকা কেটে নবায়ন (renew) করতে হবে। এই অপশনটি "মেয়াদ শেষ / রিনিউ" ট্যাব থেকে করা যাবে।</div>
      </div>

      <div class="pf-section-label">পোস্টটি কার নামে প্রকাশ হবে?</div>
      <div class="fp-options" id="sellerModeOptions">
        <div class="fp-opt" id="modePageBtn">
          <span class="fp-opt-icon">🏬</span>
          <span class="fp-opt-label">বিজনেস পেজ দিয়ে</span>
          <span class="fp-opt-balance" id="modePageSub">পেজ তৈরি করুন</span>
        </div>
        <div class="fp-opt" id="modeOnceBtn">
          <span class="fp-opt-icon">🙍</span>
          <span class="fp-opt-label">এক-বারের বিক্রেতা হিসেবে</span>
          <span class="fp-opt-balance">নাম ও ফোন নম্বর দিন</span>
        </div>
      </div>

      <div class="seller-mode-panel" id="pagePanel"></div>

      <div class="seller-mode-panel" id="oncePanel">
        <div class="field"><label>নাম / প্রতিষ্ঠানের নাম</label><input type="text" id="onceName" placeholder="যেমন: করিম স্টোর / আপনার নাম"></div>
        <div class="field"><label>ফোন নম্বর <span class="required-mark">*</span></label><input type="text" inputmode="tel" id="oncePhone" placeholder="017XXXXXXXX"></div>
        <div class="field"><label>হোয়াটসঅ্যাপ নম্বর (ঐচ্ছিক)</label><input type="text" inputmode="tel" id="onceWhatsapp" placeholder="017XXXXXXXX"></div>
        <div class="field"><label>ফেসবুক আইডি / পেজ লিংক (ঐচ্ছিক)</label><input type="text" id="onceFb" placeholder="facebook.com/..."></div>
        <div class="once-note">শুধু <b>ফোন নম্বর</b> ক্রেতাদের কাছে দেখানো বাধ্যতামূলক — বাকি যেগুলো পূরণ করবেন সেগুলোই শুধু দেখানো হবে।</div>
      </div>

      <div class="featured-box">
        <div class="featured-head">
          <label><input type="checkbox" id="pfFeatured"> ⭐ ফিচারড পোস্ট হিসেবে দেখাতে চান?</label>
          <button type="button" class="detail-btn" id="pfFeaturedDetailBtn">বিস্তারিত</button>
        </div>
        <div class="featured-detail" id="pfFeaturedDetail">
          ফিচারড পোস্ট হলে আপনার পণ্যটি সাইটের উপরের দিকে "ফিচারড" স্ট্রিপে বাছাইকৃত ইউজারদের কাছে বেশি দেখানো হবে, ফলে বিক্রি বাড়ার সম্ভাবনা থাকে। খরচ আপনার ব্যালেন্স/পয়েন্ট থেকে সাথে সাথে (রিয়েল-টাইম) কেটে নেওয়া হবে।
          <br><br>আরও বড় পরিসরে বিজ্ঞাপন দিতে চাইলে সরাসরি আমাদের বিজ্ঞাপন প্ল্যাটফর্ম ব্যবহার করতে পারেন। →
          <button type="button" class="detail-btn" id="goAdsPlatformBtn" style="margin-top:8px;">📣 বিজ্ঞাপন প্ল্যাটফর্মে যান</button>
        </div>
        <div class="featured-amt-box" id="pfFeaturedAmtBox">
          <div class="fp-note">যেকোনো একটি উপায়ে ফিচার করতে পারবেন — যত বেশি পয়েন্ট/টাকা খরচ করবেন, তত বেশি ক্রেতার কাছে পোস্টটি দেখানো হবে।</div>
          <div class="fp-options">
            <div class="fp-opt fp-opt-input" id="fpPointBtn">
              <span class="fp-opt-icon">🪙</span>
              <div class="fp-opt-body">
                <span class="fp-opt-label">পয়েন্ট দিয়ে ফিচার করুন</span>
                <input type="number" min="1" class="fp-amt-input" id="fpPointAmount" placeholder="কত পয়েন্ট খরচ করবেন?">
                <span class="fp-opt-balance" id="fpPointBalanceTxt">আপনার পয়েন্ট: ০</span>
              </div>
            </div>
            <div class="fp-opt fp-opt-input" id="fpWalletBtn">
              <span class="fp-opt-icon">💰</span>
              <div class="fp-opt-body">
                <span class="fp-opt-label">ওয়ালেট থেকে ফিচার করুন</span>
                <input type="number" min="1" class="fp-amt-input" id="fpWalletAmount" placeholder="কত টাকা খরচ করবেন?">
                <span class="fp-opt-balance" id="fpWalletBalanceTxt">ব্যালেন্স: ৳০</span>
              </div>
            </div>
          </div>
          <div class="fp-status" id="fpStatus"></div>
        </div>
      </div>

      <button class="submit-post-btn" id="pfSubmitBtn">পোস্ট প্রকাশ করুন</button>
    </div>

    <!-- TAB 2: Running posts -->
    <div class="post-tab-panel" id="tabRunning">
      <div id="runningPostsList"></div>
    </div>

    <!-- TAB 2b: Price reduction requests (offers) -->
    <div class="post-tab-panel" id="tabOffers">
      <div id="offersList"></div>
    </div>

    <!-- TAB 3: Expired / Renew -->
    <div class="post-tab-panel" id="tabExpired">
      <div id="expiredPostsList"></div>
    </div>

    <!-- TAB 3b: Viewer list (viewed but didn't order) -> Excel/CSV export, premium-gated -->
    <div class="post-tab-panel" id="tabViewers">
      <div class="viewers-intro">
        <h3 style="margin:0 0 6px;">👀 যারা পণ্য দেখেছেন কিন্তু অর্ডার করেননি</h3>
        <div style="font-size:12.5px; color:var(--muted); line-height:1.6;">আপনার পোস্ট করা পণ্যগুলো যেসব ইউজার ক্লিক করে দেখেছেন কিন্তু অর্ডার করেননি — তাদের নাম, ইমেইল ও মোবাইল নম্বরসহ একটি তালিকা এক্সেল (CSV) ফাইল হিসেবে ডাউনলোড করুন। এই লিস্ট দিয়ে আপনি পরে সরাসরি যোগাযোগ করে সেলস বাড়াতে পারবেন।</div>
      </div>

      <div id="viewersPremiumGate" class="viewers-premium-gate">
        <div class="vpg-ic">🔒</div>
        <div class="vpg-title">এই ফিচারটি শুধু প্রিমিয়াম সদস্যদের জন্য</div>
        <div class="vpg-sub">ভিউয়ারদের নাম, ইমেইল ও ফোন নম্বরসহ এক্সেল লিস্ট ডাউনলোড করতে প্রিমিয়াম মেম্বারশিপ নিন।</div>
        <button type="button" class="place-order" id="goPremiumBtn">⭐ প্রিমিয়াম মেম্বারশিপ নিন</button>
      </div>

      <div id="viewersExportBox" class="viewers-export-box" style="display:none;">
        <div class="viewers-premium-badge">⭐ আপনি একজন প্রিমিয়াম সদস্য — এক্সেল ডাউনলোড সুবিধা চালু আছে</div>
        <div class="price-row">
          <div class="field"><label>শুরুর তারিখ (From)</label><input type="date" id="vwFromDate"></div>
          <div class="field"><label>শেষের তারিখ (To)</label><input type="date" id="vwToDate"></div>
        </div>
        <button type="button" class="submit-post-btn" id="vwExportBtn">⬇️ Excel (CSV) ফাইল ডাউনলোড করুন</button>
        <div class="viewers-preview" id="viewersPreview"></div>
      </div>
    </div>

    <!-- TAB 4: Admin approve/decline activity -->
    <div class="post-tab-panel" id="tabAdminReview">
      <div id="adminReviewList"></div>
    </div>

  </div>
</div>

<!-- Create Page modal -->
<div class="overlay" id="createPageOverlay">
  <div class="modal" style="max-width:420px;">
    <button class="close" id="closeCreatePage">✕</button>
    <div style="padding:26px 24px;">
      <h3 style="margin:0 0 4px;">🏬 নতুন বিজনেস পেজ তৈরি করুন</h3>
      <div style="font-size:12.5px; color:var(--muted); margin-bottom:18px;">নিয়মিত ব্যবসা করতে চাইলে একটি পেজ তৈরি করুন — এই পেজের নামেই আপনার সব পোস্ট প্রকাশ হবে এবং ক্রেতারা পেজ প্রোফাইলে আপনার আগের পোস্ট, রিভিউ ও রেটিং দেখতে পাবে।</div>
      <div class="field"><label>পেজের নাম <span class="required-mark">*</span></label><input type="text" id="cpName" placeholder="যেমন: করিম ফ্যাশন হাউজ"></div>
      <div class="field"><label>ক্যাটাগরি (ঐচ্ছিক)</label><input type="text" id="cpCategory" placeholder="যেমন: পোশাক, ইলেকট্রনিক্স..."></div>
      <div class="field"><label>ফেসবুক পেজ/প্রোফাইল লিংক (ঐচ্ছিক)</label><input type="text" id="cpFb" placeholder="facebook.com/..."></div>
      <button class="place-order" id="cpCreateBtn" style="margin-top:6px;">পেজ তৈরি করুন</button>
    </div>
  </div>
</div>

<!-- Report vendor modal -->
<div class="overlay" id="reportVendorOverlay">
  <div class="modal" style="max-width:440px;">
    <button class="close" id="closeReportVendor">✕</button>
    <div style="padding:26px 24px;">
      <h3 style="margin:0 0 4px;">🚩 বিক্রেতাকে রিপোর্ট করুন</h3>
      <div style="font-size:12.5px; color:var(--muted); margin-bottom:16px;">সমস্যাটি জানান — আপনার রিপোর্টটি সরাসরি অ্যাডমিনের কাছে পাঠানো হবে এবং পর্যালোচনা করে ব্যবস্থা নেওয়া হবে।</div>

      <div class="report-target-box">বিক্রেতা: <b id="rvName">—</b> &nbsp;|&nbsp; ID: <b id="rvId">—</b></div>

      <label style="font-size:12.5px; font-weight:600; color:var(--muted); display:block; margin-bottom:8px;">রিপোর্টের কারণ বাছাই করুন</label>
      <div class="report-reason-list" id="rvReasonList">
        <label class="report-reason-item"><input type="radio" name="rvReason" value="fake_profile"> ভুয়া প্রোফাইল / ভুয়া তথ্য</label>
        <label class="report-reason-item"><input type="radio" name="rvReason" value="scam"> প্রতারণা / টাকা নিয়ে পণ্য না দেওয়া</label>
        <label class="report-reason-item"><input type="radio" name="rvReason" value="fake_product"> ভুয়া পণ্য / ছবির সাথে অমিল</label>
        <label class="report-reason-item"><input type="radio" name="rvReason" value="behavior"> অসদাচরণ / অনুপযুক্ত ভাষা</label>
        <label class="report-reason-item"><input type="radio" name="rvReason" value="other"> অন্যান্য</label>
      </div>

      <div class="field"><label>বিস্তারিত লিখুন (ঐচ্ছিক)</label><textarea rows="3" id="rvDetails" placeholder="ঘটনাটি সংক্ষেপে লিখুন..."></textarea></div>

      <button type="button" class="report-submit-btn" id="rvSubmitBtn">অ্যাডমিনের কাছে রিপোর্ট পাঠান</button>
    </div>
  </div>
</div>

<!-- Premium Membership page -->
<div class="overlay" id="premiumOverlay">
  <div class="modal" style="max-width:640px;">
    <button class="close" id="closePremium">✕</button>
    <div class="premium-hero">
      <div class="ph-ic">⭐</div>
      <h2>প্রিমিয়াম মেম্বারশিপ</h2>
      <p>প্রিমিয়াম সদস্য হলে আপনার পণ্য যারা দেখেছেন কিন্তু অর্ডার করেননি তাদের নাম, ইমেইল ও মোবাইল নম্বরসহ এক্সেল (CSV) লিস্ট ডাউনলোড করতে পারবেন, সাথে আরও অতিরিক্ত সুবিধা।</p>
    </div>
    <div class="premium-plans">
      <div class="premium-plan">
        <div class="pp-name">মাসিক প্ল্যান</div>
        <div class="pp-price">৳১৯৯ <span>/ মাস</span></div>
        <ul>
          <li>ভিউয়ার এক্সেল লিস্ট ডাউনলোড</li>
          <li>পোস্ট বেশি মানুষের কাছে প্রাধান্য পাবে</li>
          <li>বিশেষ সাপোর্ট</li>
        </ul>
        <button type="button" class="place-order" data-plan="monthly">এই প্ল্যান নিন</button>
      </div>
      <div class="premium-plan best">
        <div class="pp-tag">সাশ্রয়ী</div>
        <div class="pp-name">বার্ষিক প্ল্যান</div>
        <div class="pp-price">৳১৯৯৯ <span>/ বছর</span></div>
        <ul>
          <li>ভিউয়ার এক্সেল লিস্ট ডাউনলোড</li>
          <li>পোস্ট বেশি মানুষের কাছে প্রাধান্য পাবে</li>
          <li>বিশেষ সাপোর্ট</li>
          <li>২ মাসের সমান সাশ্রয়</li>
        </ul>
        <button type="button" class="place-order" data-plan="yearly">এই প্ল্যান নিন</button>
      </div>
    </div>
    <div style="text-align:center; padding:0 24px 24px; font-size:11.5px; color:var(--muted);">এটি একটি ডেমো — প্ল্যান বেছে নিলেই প্রিমিয়াম সুবিধা চালু হয়ে যাবে।</div>
  </div>
</div>

<!-- Near Me location picker modal -->
<div class="overlay" id="nearMeOverlay">
  <div class="modal nm-modal" style="max-width:440px;">
    <button class="close" id="closeNearMe">✕</button>
    <div style="padding:26px 24px;">
      <div class="nm-hero-ic">📍</div>
      <h3 style="margin:0 0 6px; text-align:center;">আপনার এলাকার পণ্য দেখুন</h3>
      <div style="font-size:12.5px; color:var(--muted); margin-bottom:20px; text-align:center;">এক ক্লিকেই আপনার এলাকা খুঁজে বের করে কাছাকাছি বিক্রেতা ও পণ্য দেখিয়ে দেব — টাইপ করার দরকার নেই।</div>

      <button type="button" class="nm-detect-btn" id="nmDetectBtn">
        <span class="nm-detect-ic">🎯</span>
        <span>
          <span class="nm-detect-title">এক ক্লিকে আমার এলাকা খুঁজুন</span>
          <span class="nm-detect-sub">লোকেশন চিনে নিয়ে সাথে সাথেই কাছের পণ্য দেখাবে</span>
        </span>
      </button>
      <div class="nm-detect-status" id="nmDetectStatus"></div>

      <div class="nm-divider"><span>অথবা নিজে থেকে বেছে নিন</span></div>

      <div class="field"><label>বিভাগ</label>
        <select id="nmDivision">
          <option>ঢাকা</option><option>চট্টগ্রাম</option><option>রাজশাহী</option><option>খুলনা</option>
          <option>বরিশাল</option><option>সিলেট</option><option>রংপুর</option><option>ময়মনসিংহ</option>
        </select>
      </div>
      <div class="field"><label>জেলা</label><input type="text" id="nmDistrict" placeholder="যেমন: ঢাকা"></div>
      <div class="field"><label>উপজেলা</label><input type="text" id="nmUpazila" placeholder="যেমন: ধামরাই"></div>
      <button class="place-order" id="nmApplyBtn">✅ এই এলাকার পণ্য দেখান</button>
    </div>
  </div>
</div>

<!-- Buyer Dashboard modal -->
<div class="overlay" id="buyerDashOverlay">
  <div class="modal dash-modal">
    <button class="close" id="closeBuyerDash">✕</button>
    <div class="dash-head">
      <div class="dash-head-avatar" id="dashUserAvatar">🧑</div>
      <div>
        <div class="dash-head-name" id="dashUserName">—</div>
        <div class="dash-head-sub">আপনার সব কেনাকাটা, বার্তা ও পছন্দ — এক জায়গায়</div>
      </div>
    </div>
    <div class="dash-body">
      <div class="dash-sidebar" id="dashSidebar">
        <div class="dash-nav-group-label">কেনাকাটা</div>
        <button class="dash-nav-item active" data-bdtab="orders"><span class="dn-ic">📦</span>অর্ডার করা পণ্য</button>
        <button class="dash-nav-item" data-bdtab="purchased"><span class="dn-ic">🧾</span>আগে কেনা পণ্য</button>
        <button class="dash-nav-item" data-bdtab="payments"><span class="dn-ic">💳</span>পেমেন্ট / COD সামারি</button>
        <button class="dash-nav-item" data-bdtab="gifts"><span class="dn-ic">🎁</span>উপহার পাঠানো</button>
        <div class="dash-nav-group-label">পছন্দ ও তালিকা</div>
        <button class="dash-nav-item" data-bdtab="viewed"><span class="dn-ic">👁️</span>দেখা পণ্য</button>
        <button class="dash-nav-item" data-bdtab="saved"><span class="dn-ic">♡</span>সেভ করা পণ্য</button>
        <button class="dash-nav-item" data-bdtab="drops"><span class="dn-ic">🔻</span>দাম কমেছে</button>
        <button class="dash-nav-item" data-bdtab="newposts"><span class="dn-ic">🆕</span>নতুন পোস্ট</button>
        <div class="dash-nav-group-label">বিক্রেতা সম্পর্ক</div>
        <button class="dash-nav-item" data-bdtab="messages"><span class="dn-ic">💬</span>সেলার মেসেজ</button>
        <button class="dash-nav-item" data-bdtab="reviews"><span class="dn-ic">📝</span>আমার দেওয়া রিভিউ</button>
        <button class="dash-nav-item" data-bdtab="followed"><span class="dn-ic">🏬</span>ফলো করা সেলার</button>
        <button class="dash-nav-item" data-bdtab="liked"><span class="dn-ic">👍</span>লাইক করা পেজ</button>
        <div class="dash-nav-group-label">অ্যাকাউন্ট</div>
        <button class="dash-nav-item" data-bdtab="profile"><span class="dn-ic">🏠</span>ঠিকানা ও প্রোফাইল</button>
      </div>
      <div class="dash-content">
        <div class="dash-panel active" id="bdOrders"><div id="bdOrdersList"></div></div>
        <div class="dash-panel" id="bdPurchased"><div id="bdPurchasedList"></div></div>
        <div class="dash-panel" id="bdPayments"><div id="bdPaymentsList"></div></div>
        <div class="dash-panel" id="bdGifts"><div id="bdGiftsList"></div></div>
        <div class="dash-panel" id="bdViewed"><div id="bdViewedList"></div></div>
        <div class="dash-panel" id="bdSaved"><div id="bdSavedList"></div></div>
        <div class="dash-panel" id="bdDrops"><div id="bdDropsList"></div></div>
        <div class="dash-panel" id="bdNewPosts"><div id="bdNewPostsList"></div></div>
        <div class="dash-panel" id="bdMessages"><div id="bdMessagesList"></div></div>
        <div class="dash-panel" id="bdReviews"><div id="bdReviewsList"></div></div>
        <div class="dash-panel" id="bdFollowed"><div id="bdFollowedList"></div></div>
        <div class="dash-panel" id="bdLiked"><div id="bdLikedList"></div></div>
        <div class="dash-panel" id="bdProfile">
          <div class="bd-profile-form">
            <div class="field"><label>পুরো নাম</label><input type="text" id="bdProfileName"></div>
            <div class="field"><label>ফোন নম্বর</label><input type="text" id="bdProfilePhone"></div>
            <div class="addr-grid">
              <div class="field"><label>বিভাগ</label>
                <select id="bdProfileDivision">
                  <option>ঢাকা</option><option>চট্টগ্রাম</option><option>রাজশাহী</option><option>খুলনা</option>
                  <option>বরিশাল</option><option>সিলেট</option><option>রংপুর</option><option>ময়মনসিংহ</option>
                </select>
              </div>
              <div class="field"><label>জেলা</label><select id="bdProfileDistrict"><option value="">আগে বিভাগ বাছাই করুন</option></select></div>
              <div class="field"><label>উপজেলা</label><select id="bdProfileUpazila" disabled><option value="">আগে জেলা বাছাই করুন</option></select></div>
              <div class="field"><label>থানা</label><select id="bdProfileThana" disabled><option value="">আগে উপজেলা বাছাই করুন</option></select></div>
              <div class="field"><label>গ্রাম/মহল্লা</label><input type="text" id="bdProfileVillage"></div>
              <div class="field"><label>বাসা নম্বর</label><input type="text" id="bdProfileHouse"></div>
            </div>
            <button type="button" class="place-order" id="bdProfileSaveBtn">✅ প্রোফাইল সংরক্ষণ করুন</button>
            <div class="bd-profile-saved-note" id="bdProfileSavedNote">সংরক্ষণ করা হয়েছে — পরবর্তী চেকআউটে এই তথ্যই স্বয়ংক্রিয়ভাবে ব্যবহৃত হবে।</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- Seller chat modal -->
<div class="overlay" id="chatOverlay">
  <div class="modal" style="max-width:440px;">
    <button class="close" id="closeChat">✕</button>
    <div class="chat-box">
      <div class="chat-head" id="chatHeadClickable" title="প্রোফাইল দেখতে ক্লিক করুন">
        <div class="chat-head-avatar" id="chatSellerAvatar">🧑</div>
        <div class="chat-head-info">
          <div class="chat-head-name" id="chatSellerName">—</div>
          <div class="chat-head-id" id="chatSellerId">—</div>
        </div>
        <span class="chat-head-view">প্রোফাইল দেখুন ›</span>
      </div>
      <div class="chat-product-bar" id="chatProductBar" style="display:none;"></div>
      <div class="chat-messages" id="chatMessages"></div>
      <div class="chat-input-row">
        <input type="text" id="chatInput" placeholder="মেসেজ লিখুন...">
        <button type="button" id="chatSendBtn">➤</button>
      </div>
    </div>
  </div>
</div>

<!-- Digital Deal Receipt modal -->
<div class="overlay" id="receiptOverlay">
  <div class="modal" style="max-width:460px;">
    <button class="close" id="closeReceipt">✕</button>
    <div class="receipt-box" id="receiptBox"></div>
  </div>
</div>

<div class="toast-note" id="toastNote"></div>

<script>
  const POINT_RATE = 10; // ১০ পয়েন্ট = ১ টাকা
  let basePoints = 0;   // ব্যবহারকারীর বর্তমান পয়েন্ট ব্যালেন্স (এখন থেকে খরচ হলে কমবে)
  let baseTaka = basePoints / POINT_RATE; // পয়েন্ট ব্যালেন্সের টাকার মূল্য

  // Fetch real points from session
  const authApi = window.location.hostname === 'localhost' ? 'http://localhost:8000/api' : '/api';
  console.log("Fetching points from:", authApi + '/auth/get-session');
  fetch(authApi + '/auth/get-session', { credentials: 'include' })
    .then(r => r.json())
    .then(data => {
      console.log("Session data for points:", data);
      if (data && data.user) {
        if (typeof data.user.points === 'number') {
          console.log("Updating points to:", data.user.points);
          basePoints = data.user.points;
          baseTaka = basePoints / POINT_RATE;
          if (typeof renderPointsWidget === 'function') renderPointsWidget();
        } else {
          console.log("User found, but points is not a number:", data.user.points);
        }
      } else {
        console.log("No user in session data");
      }
    })
    .catch(err => console.error("Error fetching points:", err));

  // চেকআউটে "পয়েন্ট দিয়ে পরিশোধ করুন" সিস্টেম চালু — ব্যবহারকারীর আসল/লাইভ পয়েন্ট ব্যালেন্স (basePoints/baseTaka) থেকেই এটি নেওয়া হয়, তাই পয়েন্ট খরচ হলে ওয়ালেট/পয়েন্ট বাজার পেজেও আপডেট হয়ে যাবে।
  Object.defineProperty(window, 'CHECKOUT_POINTS_BALANCE', { get: function(){ return basePoints; } });
  Object.defineProperty(window, 'CHECKOUT_POINTS_TAKA', { get: function(){ return baseTaka; } });
  const bnDigits = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
  function toBn(num){ return String(num).split('').map(ch => /[0-9]/.test(ch) ? bnDigits[ch] : ch).join(''); }
  // ---- YouTube লিংক থেকে embed URL বের করা (watch?v=, youtu.be/, shorts/, embed/ — সব ফরম্যাট সাপোর্ট করে) ----
  function getYoutubeEmbedUrl(url){
    if(!url) return null;
    try{
      const u = new URL(url.trim());
      const host = u.hostname.replace('www.','');
      let videoId = null;
      if(host === 'youtu.be'){
        videoId = u.pathname.slice(1);
      } else if(host === 'youtube.com' || host === 'm.youtube.com'){
        if(u.pathname === '/watch'){
          videoId = u.searchParams.get('v');
        } else if(u.pathname.startsWith('/shorts/')){
          videoId = u.pathname.split('/shorts/')[1];
        } else if(u.pathname.startsWith('/embed/')){
          videoId = u.pathname.split('/embed/')[1];
        }
      }
      if(!videoId) return null;
      videoId = videoId.split('?')[0].split('&')[0];
      return 'https://www.youtube.com/embed/' + videoId;
    } catch(e){
      return null;
    }
  }
  function priceLabel(extra, discountPct, regularPrice){
    // ধাপে ধাপে হিসাব: বর্তমান মূল্য → সাইটের ডিসকাউন্ট → সাবটোটাল → পয়েন্ট ব্যালেন্স কভার → চূড়ান্ত মূল্য
    const disc = discountPct ? Math.round(extra * discountPct / 100) : 0;
    const subtotal = extra - disc;
    const pointValue = baseTaka; // বর্তমান পয়েন্ট ব্যালেন্সের টাকার মূল্য
    if(extra === 0){
      return \`<div class="price-calc-card pcc-free"><span class="pcc-free-ic">🎁</span><div><div class="pcc-free-title">সম্পূর্ণ ফ্রি</div><div class="pcc-free-sub">🪙 \${toBn(basePoints)} পয়েন্ট ব্যালেন্স দিয়েই পাচ্ছেন</div></div></div>\`;
    }
    const pointsUsedTaka = Math.min(pointValue, subtotal);
    const payable = Math.max(0, subtotal - pointsUsedTaka);
    const effectiveRegular = (regularPrice != null && regularPrice > extra) ? regularPrice : extra;
    const hasRealDiscount = effectiveRegular > extra;
    // ধাপ নম্বরগুলো আগে থেকেই সঠিক ক্রমে (উপরে থেকে নিচে যেভাবে দেখানো হবে) ঠিক করে নেওয়া হচ্ছে
    let step = 0;
    const regularStep = ++step;
    const currentStep = ++step;
    const discountStep = discountPct ? ++step : null;
    const pointsStep = ++step;
    const regularRow = \`
            <tr class="pcc-tr pcc-tr-regular">
              <td class="pcc-td-step"><span class="pcc-step">\${toBn(regularStep)}</span></td>
              <td class="pcc-td-label">🏷️ পণ্যের Regular মূল্য</td>
              <td class="pcc-td-val\${hasRealDiscount ? ' pcc-td-strike' : ''}">৳\${toBn(effectiveRegular)}</td>
            </tr>\`;
    const discountRow = discountPct ? \`
            <tr class="pcc-tr pcc-tr-discount">
              <td class="pcc-td-step"><span class="pcc-step">\${toBn(discountStep)}</span></td>
              <td class="pcc-td-label">🎉 ঈদ উপলক্ষে ডিসকাউন্ট (\${toBn(discountPct)}%)</td>
              <td class="pcc-td-val">− ৳\${toBn(disc)}</td>
            </tr>
            <tr class="pcc-tr pcc-tr-subtotal">
              <td class="pcc-td-step">=</td>
              <td class="pcc-td-label">সাবটোটাল</td>
              <td class="pcc-td-val">৳\${toBn(subtotal)}</td>
            </tr>\` : '';
    return \`
      <div class="price-calc-card">
        <div class="pcc-breakdown-label">🧾 মূল্যের বিস্তারিত হিসাব</div>
        <table class="pcc-table">
          <thead>
            <tr><th>ক্রম</th><th>বিবরণ</th><th>পরিমাণ</th></tr>
          </thead>
          <tbody>
            <tr class="pcc-tr pcc-tr-balance">
              <td class="pcc-td-step"><span class="pcc-step pcc-step-balance">🪙</span></td>
              <td class="pcc-td-label">
                <span class="pcc-balance-title">আপনার পয়েন্ট ব্যালেন্স</span>
                <span class="pcc-balance-points">\${toBn(basePoints)}<small> পয়েন্ট</small></span>
              </td>
              <td class="pcc-td-val"><span class="pcc-balance-pill">≈ ৳\${toBn(pointValue)}</span></td>
            </tr>
            \${regularRow}
            <tr class="pcc-tr pcc-tr-total">
              <td class="pcc-td-step"><span class="pcc-step">\${toBn(currentStep)}</span></td>
              <td class="pcc-td-label">💰 পণ্যের ডিসকাউন্ট সহ বর্তমান মূল্য</td>
              <td class="pcc-td-val">৳\${toBn(extra)}</td>
            </tr>
            \${discountRow}
            <tr class="pcc-tr pcc-tr-points">
              <td class="pcc-td-step"><span class="pcc-step">\${toBn(pointsStep)}</span></td>
              <td class="pcc-td-label">🪙 পয়েন্ট ব্যালেন্স থেকে সেভ হয়েছে</td>
              <td class="pcc-td-val">− ৳\${toBn(pointsUsedTaka)}</td>
            </tr>
          </tbody>
          <tfoot>
            <tr class="pcc-tr-final">
              <td colspan="2">✅ আপনাকে দিতে হবে মাত্র</td>
              <td><span class="pcc-row-final-amt">৳\${toBn(payable)}</span></td>
            </tr>
          </tfoot>
        </table>
        \${discountPct ? \`<div class="pcc-offer">🎉 এই পণ্যে <b>\${toBn(discountPct)}%</b> ডিসকাউন্ট চলছে — আপনি সাশ্রয় করলেন ৳\${toBn(disc)}</div>\` : ''}
      </div>\`;
  }

  // ছোট জায়গার জন্য (কার্ট, বিক্রেতার প্রোফাইলের পোস্ট লিস্ট) — এক লাইনে দাম + অফার ব্যাজ, আধুনিক ও পরিষ্কার
  function compactPriceLabel(extra, discountPct){
    if(extra === 0){
      return \`<span class="cpl-tag cpl-free">🎁 সম্পূর্ণ ফ্রি</span>\`;
    }
    const disc = discountPct ? Math.round(extra * discountPct / 100) : 0;
    const finalExtra = extra - disc;
    const pointValue = baseTaka;
    const vendorPrice = pointValue + extra;
    const hasOffer = !!discountPct;
    return \`<span class="cpl-tag">
        \${hasOffer ? \`<span class="cpl-strike">৳\${toBn(vendorPrice)}</span>\` : ''}
        <span class="cpl-final">৳\${toBn(finalExtra)}</span>
        \${hasOffer ? \`<span class="cpl-offer">🏷️ -\${toBn(discountPct)}% অফার</span>\` : \`<span class="cpl-note">🪙 পয়েন্ট বাদে</span>\`}
      </span>\`;
  }

  function simplePriceLabel(extra){
    // পোস্ট গ্রিডে শুধু চূড়ান্ত মূল্য দেখানো হবে, পয়েন্ট ভাঙার হিসাব দেখানো হবে না
    if(extra === 0){
      return \`<span class="price-simple">🎁 সম্পূর্ণ ফ্রি</span>\`;
    }
    return \`<span class="price-simple">মূল্য ৳\${toBn(extra)}</span>\`;
  }

  // পোস্ট গ্রিডের কার্ডে সহজভাবে বোঝানোর জন্য — পয়েন্ট ব্যালেন্স ব্যবহার করে দাম কতটা কমলো সেটা এক নজরে দেখাবে
  function gridPriceLabel(extra, discountPct){
    const disc = discountPct ? Math.round(extra * discountPct / 100) : 0;
    const finalExtra = extra - disc;
    const pointValue = baseTaka; // বর্তমান পয়েন্ট ব্যালেন্সের টাকার মূল্য
    if(extra === 0){
      return \`<div class="grid-price"><span class="pb-free">🎁 \${toBn(basePoints)} পয়েন্টেই সম্পূর্ণ ফ্রি</span></div>\`;
    }
    const vendorPrice = pointValue + extra;
    return \`
      <div class="grid-price">
        <div class="grid-price-main">
          <span class="gp-strike">৳\${toBn(vendorPrice)}</span>
          <span class="gp-final">৳\${toBn(finalExtra)}</span>
          \${discountPct ? \`<span class="pb-chip pb-offer">-\${toBn(discountPct)}%</span>\` : ''}
        </div>
        <div class="grid-price-note">🪙 \${toBn(basePoints)} পয়েন্ট ব্যালেন্স (৳\${toBn(pointValue)}) ব্যবহার করায় আপনাকে দিতে হচ্ছে শুধু ৳\${toBn(finalExtra)}</div>
      </div>\`;
  }

  // ---------- Bangladesh location data (Division -> District -> Upazila) + Thana lookup ----------
  const BD_LOCATIONS = {
    "ঢাকা": {
      "ঢাকা": ["ঢাকা সিটি (মহানগর)","ধামরাই","সাভার","কেরানীগঞ্জ","নবাবগঞ্জ","দোহার"],
      "গাজীপুর": ["গাজীপুর সিটি (মহানগর)","কালিয়াকৈর","কালীগঞ্জ","কাপাসিয়া","শ্রীপুর"],
      "নারায়ণগঞ্জ": ["নারায়ণগঞ্জ সদর","বন্দর","রূপগঞ্জ","সোনারগাঁও","আড়াইহাজার"],
      "নরসিংদী": ["নরসিংদী সদর","বেলাবো","মনোহরদী","পলাশ","রায়পুরা","শিবপুর"],
      "মানিকগঞ্জ": ["মানিকগঞ্জ সদর","সাটুরিয়া","সিংগাইর","শিবালয়","ঘিওর","দৌলতপুর","হরিরামপুর"],
      "মুন্সিগঞ্জ": ["মুন্সিগঞ্জ সদর","শ্রীনগর","সিরাজদিখান","লৌহজং","টঙ্গিবাড়ী","গজারিয়া"],
      "রাজবাড়ী": ["রাজবাড়ী সদর","গোয়ালন্দ","পাংশা","বালিয়াকান্দি","কালুখালী"],
      "ফরিদপুর": ["ফরিদপুর সদর","আলফাডাঙ্গা","বোয়ালমারী","ভাঙ্গা","চরভদ্রাসন","মধুখালী","নগরকান্দা","সদরপুর","সালথা"],
      "গোপালগঞ্জ": ["গোপালগঞ্জ সদর","কাশিয়ানী","কোটালীপাড়া","মুকসুদপুর","টুঙ্গিপাড়া"],
      "মাদারীপুর": ["মাদারীপুর সদর","কালকিনি","রাজৈর","শিবচর","ডাসার"],
      "শরীয়তপুর": ["শরীয়তপুর সদর","ভেদরগঞ্জ","ডামুড্যা","গোসাইরহাট","নড়িয়া","জাজিরা"],
      "টাঙ্গাইল": ["টাঙ্গাইল সদর","বাসাইল","ভুয়াপুর","দেলদুয়ার","ঘাটাইল","গোপালপুর","কালিহাতী","মধুপুর","মির্জাপুর","নাগরপুর","সখিপুর","ধনবাড়ী"],
      "কিশোরগঞ্জ": ["কিশোরগঞ্জ সদর","অষ্টগ্রাম","বাজিতপুর","ভৈরব","হোসেনপুর","ইটনা","করিমগঞ্জ","কটিয়াদী","কুলিয়ারচর","মিঠামইন","নিকলী","পাকুন্দিয়া","তাড়াইল"],
    },
    "চট্টগ্রাম": {
      "চট্টগ্রাম": ["চট্টগ্রাম সিটি (মহানগর)","সীতাকুণ্ড","মীরসরাই","পটিয়া","সন্দ্বীপ","বাঁশখালী","বোয়ালখালী","আনোয়ারা","চন্দনাইশ","রাঙ্গুনিয়া","রাউজান","ফটিকছড়ি","হাটহাজারী","লোহাগাড়া","সাতকানিয়া","কর্ণফুলী"],
      "কক্সবাজার": ["কক্সবাজার সদর","চকরিয়া","কুতুবদিয়া","মহেশখালী","রামু","টেকনাফ","উখিয়া","পেকুয়া"],
      "রাঙ্গামাটি": ["রাঙ্গামাটি সদর","বাঘাইছড়ি","বরকল","বিলাইছড়ি","জুরাছড়ি","কাউখালী","কাপ্তাই","লংগদু","নানিয়ারচর","রাজস্থলী"],
      "বান্দরবান": ["বান্দরবান সদর","আলীকদম","লামা","নাইক্ষ্যংছড়ি","রুমা","রোয়াংছড়ি","থানচি"],
      "খাগড়াছড়ি": ["খাগড়াছড়ি সদর","দীঘিনালা","লক্ষ্মীছড়ি","মহালছড়ি","মানিকছড়ি","মাটিরাঙ্গা","পানছড়ি","রামগড়","গুইমারা"],
      "কুমিল্লা": ["কুমিল্লা সদর","আদর্শ সদর","বরুড়া","ব্রাহ্মণপাড়া","চান্দিনা","চৌদ্দগ্রাম","দাউদকান্দি","দেবিদ্বার","হোমনা","লাকসাম","মুরাদনগর","নাঙ্গলকোট","তিতাস","মেঘনা","মনোহরগঞ্জ","বুড়িচং","সদর দক্ষিণ"],
      "ফেনী": ["ফেনী সদর","ছাগলনাইয়া","দাগনভূঞা","ফুলগাজী","পরশুরাম","সোনাগাজী"],
      "নোয়াখালী": ["নোয়াখালী সদর","বেগমগঞ্জ","চাটখিল","কোম্পানীগঞ্জ","হাতিয়া","কবিরহাট","সেনবাগ","সুবর্ণচর","সোনাইমুড়ি"],
      "লক্ষ্মীপুর": ["লক্ষ্মীপুর সদর","কমলনগর","রামগঞ্জ","রায়পুর","রামগতি"],
      "ব্রাহ্মণবাড়িয়া": ["ব্রাহ্মণবাড়িয়া সদর","আশুগঞ্জ","বাঞ্ছারামপুর","বিজয়নগর","কসবা","নবীনগর","নাসিরনগর","সরাইল","আখাউড়া"],
      "চাঁদপুর": ["চাঁদপুর সদর","ফরিদগঞ্জ","হাইমচর","হাজীগঞ্জ","কচুয়া","মতলব উত্তর","মতলব দক্ষিণ","শাহরাস্তি"],
    },
    "রাজশাহী": {
      "রাজশাহী": ["রাজশাহী সিটি (মহানগর)","গোদাগাড়ী","তানোর","চারঘাট","বাঘা","দুর্গাপুর","পবা","পুঠিয়া","বাগমারা","মোহনপুর"],
      "নাটোর": ["নাটোর সদর","বড়াইগ্রাম","বাগাতিপাড়া","গুরুদাসপুর","লালপুর","নলডাঙ্গা","সিংড়া"],
      "নওগাঁ": ["নওগাঁ সদর","আত্রাই","বদলগাছী","ধামইরহাট","মহাদেবপুর","মান্দা","নিয়ামতপুর","পত্নীতলা","পোরশা","রাণীনগর","সাপাহার"],
      "চাঁপাইনবাবগঞ্জ": ["চাঁপাইনবাবগঞ্জ সদর","ভোলাহাট","গোমস্তাপুর","নাচোল","শিবগঞ্জ"],
      "পাবনা": ["পাবনা সদর","আটঘরিয়া","বেড়া","ভাঙ্গুড়া","চাটমোহর","ফরিদপুর","ঈশ্বরদী","সাঁথিয়া","সুজানগর"],
      "সিরাজগঞ্জ": ["সিরাজগঞ্জ সদর","বেলকুচি","চৌহালী","কামারখন্দ","কাজীপুর","রায়গঞ্জ","শাহজাদপুর","তাড়াশ","উল্লাপাড়া"],
      "বগুড়া": ["বগুড়া সদর","আদমদীঘি","ধুনট","দুপচাঁচিয়া","গাবতলী","কাহালু","নন্দীগ্রাম","সারিয়াকান্দি","শাজাহানপুর","শিবগঞ্জ","শেরপুর","সোনাতলা"],
      "জয়পুরহাট": ["জয়পুরহাট সদর","আক্কেলপুর","কালাই","ক্ষেতলাল","পাঁচবিবি"],
    },
    "খুলনা": {
      "খুলনা": ["খুলনা সিটি (মহানগর)","বটিয়াঘাটা","দাকোপ","ডুমুরিয়া","দিঘলিয়া","কয়রা","পাইকগাছা","ফুলতলা","রূপসা","তেরখাদা"],
      "বাগেরহাট": ["বাগেরহাট সদর","চিতলমারী","ফকিরহাট","কচুয়া","মংলা","মোরেলগঞ্জ","রামপাল","শরণখোলা","মোল্লাহাট"],
      "সাতক্ষীরা": ["সাতক্ষীরা সদর","আশাশুনি","দেবহাটা","কালিগঞ্জ","কলারোয়া","শ্যামনগর","তালা"],
      "যশোর": ["যশোর সদর","অভয়নগর","বাঘারপাড়া","চৌগাছা","ঝিকরগাছা","কেশবপুর","মণিরামপুর","শার্শা"],
      "ঝিনাইদহ": ["ঝিনাইদহ সদর","হরিণাকুণ্ডু","কালীগঞ্জ","কোটচাঁদপুর","মহেশপুর","শৈলকুপা"],
      "মাগুরা": ["মাগুরা সদর","মহম্মদপুর","শালিখা","শ্রীপুর"],
      "নড়াইল": ["নড়াইল সদর","কালিয়া","লোহাগড়া"],
      "কুষ্টিয়া": ["কুষ্টিয়া সদর","ভেড়ামারা","দৌলতপুর","কুমারখালী","খোকসা","মিরপুর"],
      "চুয়াডাঙ্গা": ["চুয়াডাঙ্গা সদর","আলমডাঙ্গা","দামুড়হুদা","জীবননগর"],
      "মেহেরপুর": ["মেহেরপুর সদর","গাংনী","মুজিবনগর"],
    },
    "বরিশাল": {
      "বরিশাল": ["বরিশাল সিটি (মহানগর)","আগৈলঝড়া","বাবুগঞ্জ","বাকেরগঞ্জ","বানারীপাড়া","গৌরনদী","হিজলা","মেহেন্দিগঞ্জ","মুলাদী","উজিরপুর"],
      "ভোলা": ["ভোলা সদর","বোরহানউদ্দিন","চরফ্যাশন","দৌলতখান","লালমোহন","মনপুরা","তজুমদ্দিন"],
      "পটুয়াখালী": ["পটুয়াখালী সদর","বাউফল","দশমিনা","দুমকি","গলাচিপা","কলাপাড়া","মির্জাগঞ্জ","রাঙ্গাবালী"],
      "পিরোজপুর": ["পিরোজপুর সদর","ভাণ্ডারিয়া","ইন্দুরকানী","কাউখালী","মঠবাড়িয়া","নাজিরপুর","নেছারাবাদ"],
      "বরগুনা": ["বরগুনা সদর","আমতলী","বামনা","বেতাগী","পাথরঘাটা","তালতলী"],
      "ঝালকাঠি": ["ঝালকাঠি সদর","কাঁঠালিয়া","নলছিটি","রাজাপুর"],
    },
    "সিলেট": {
      "সিলেট": ["সিলেট সিটি (মহানগর)","বালাগঞ্জ","বিয়ানীবাজার","বিশ্বনাথ","কোম্পানীগঞ্জ","ফেঞ্চুগঞ্জ","গোলাপগঞ্জ","গোয়াইনঘাট","জকিগঞ্জ","জৈন্তাপুর","কানাইঘাট","দক্ষিণ সুরমা","ওসমানীনগর"],
      "মৌলভীবাজার": ["মৌলভীবাজার সদর","বড়লেখা","কমলগঞ্জ","কুলাউড়া","জুড়ী","রাজনগর","শ্রীমঙ্গল"],
      "হবিগঞ্জ": ["হবিগঞ্জ সদর","আজমিরীগঞ্জ","বাহুবল","বানিয়াচং","চুনারুঘাট","লাখাই","মাধবপুর","নবীগঞ্জ","শায়েস্তাগঞ্জ"],
      "সুনামগঞ্জ": ["সুনামগঞ্জ সদর","বিশ্বম্ভরপুর","ছাতক","দক্ষিণ সুনামগঞ্জ","দিরাই","দোয়ারাবাজার","ধর্মপাশা","জগন্নাথপুর","জামালগঞ্জ","শাল্লা","তাহিরপুর"],
    },
    "রংপুর": {
      "রংপুর": ["রংপুর সিটি (মহানগর)","বদরগঞ্জ","গঙ্গাচড়া","কাউনিয়া","মিঠাপুকুর","পীরগাছা","পীরগঞ্জ","তারাগঞ্জ"],
      "দিনাজপুর": ["দিনাজপুর সদর","বিরল","বিরামপুর","বোচাগঞ্জ","চিরিরবন্দর","ফুলবাড়ী","ঘোড়াঘাট","হাকিমপুর","কাহারোল","খানসামা","নবাবগঞ্জ","পার্বতীপুর"],
      "কুড়িগ্রাম": ["কুড়িগ্রাম সদর","ভুরুঙ্গামারী","চর রাজিবপুর","চিলমারী","ফুলবাড়ী","নাগেশ্বরী","রাজারহাট","রৌমারী","উলিপুর"],
      "গাইবান্ধা": ["গাইবান্ধা সদর","ফুলছড়ি","গোবিন্দগঞ্জ","পলাশবাড়ী","সাদুল্লাপুর","সাঘাটা","সুন্দরগঞ্জ"],
      "নীলফামারী": ["নীলফামারী সদর","ডিমলা","ডোমার","জলঢাকা","কিশোরগঞ্জ","সৈয়দপুর"],
      "পঞ্চগড়": ["পঞ্চগড় সদর","আটোয়ারী","বোদা","দেবীগঞ্জ","তেঁতুলিয়া"],
      "ঠাকুরগাঁও": ["ঠাকুরগাঁও সদর","বালিয়াডাঙ্গী","হরিপুর","পীরগঞ্জ","রাণীশংকৈল"],
      "লালমনিরহাট": ["লালমনিরহাট সদর","আদিতমারী","কালীগঞ্জ","হাতীবান্ধা","পাটগ্রাম"],
    },
    "ময়মনসিংহ": {
      "ময়মনসিংহ": ["ময়মনসিংহ সিটি (মহানগর)","ভালুকা","ফুলবাড়িয়া","গফরগাঁও","গৌরীপুর","হালুয়াঘাট","ঈশ্বরগঞ্জ","মুক্তাগাছা","নান্দাইল","ফুলপুর","ত্রিশাল","তারাকান্দা","ধোবাউড়া"],
      "জামালপুর": ["জামালপুর সদর","বকশীগঞ্জ","দেওয়ানগঞ্জ","ইসলামপুর","মাদারগঞ্জ","মেলান্দহ","সরিষাবাড়ী"],
      "নেত্রকোনা": ["নেত্রকোনা সদর","আটপাড়া","বারহাট্টা","দুর্গাপুর","খালিয়াজুরী","কলমাকান্দা","কেন্দুয়া","মদন","মোহনগঞ্জ","পূর্বধলা"],
      "শেরপুর": ["শেরপুর সদর","ঝিনাইগাতী","নকলা","নালিতাবাড়ী","শ্রীবরদী"],
    },
  };

  // Thana lists for metro / city-corporation areas; other upazilas map to a single default thana (upazila-name based)
  const BD_METRO_THANAS = {
    "ঢাকা সিটি (মহানগর)": ["ধানমন্ডি","গুলশান","বনানী","বাড্ডা","ভাটারা","উত্তরা পশ্চিম","উত্তরা পূর্ব","উত্তরখান","দক্ষিণখান","তুরাগ","খিলক্ষেত","মিরপুর","পল্লবী","শাহ আলী","দারুস সালাম","কাফরুল","ক্যান্টনমেন্ট","মোহাম্মদপুর","আদাবর","শেরেবাংলা নগর","তেজগাঁও","তেজগাঁও শিল্প এলাকা","রমনা","শাহবাগ","নিউমার্কেট","কলাবাগান","হাজারীবাগ","লালবাগ","চকবাজার","কোতোয়ালী","বংশাল","সূত্রাপুর","ওয়ারী","গেন্ডারিয়া","যাত্রাবাড়ী","ডেমরা","শ্যামপুর","কদমতলী","খিলগাঁও","সবুজবাগ","মুগদা","রামপুরা","বাসাবো","মতিঝিল","পল্টন","শাহজাহানপুর","বিমানবন্দর","ভাষানটেক","রূপনগর"],
    "চট্টগ্রাম সিটি (মহানগর)": ["কোতোয়ালী","ডবলমুরিং","পাঁচলাইশ","খুলশী","বাকলিয়া","চকবাজার","পাহাড়তলী","আকবরশাহ","বন্দর","ইপিজেড","হালিশহর","পতেঙ্গা","সদরঘাট","চান্দগাঁও","বায়েজিদ বোস্তামী","কর্ণফুলী"],
    "খুলনা সিটি (মহানগর)": ["খুলনা কোতোয়ালী","সোনাডাঙ্গা","খালিশপুর","দৌলতপুর","খানজাহান আলী","লবণচরা","হরিণটানা","আড়ংঘাটা"],
    "রাজশাহী সিটি (মহানগর)": ["বোয়ালিয়া","রাজপাড়া","মতিহার","শাহ মখদুম","চন্দ্রিমা","কাশিয়াডাঙ্গা"],
    "বরিশাল সিটি (মহানগর)": ["কোতোয়ালী","বন্দর","এয়ারপোর্ট","কাউনিয়া"],
    "সিলেট সিটি (মহানগর)": ["কোতোয়ালী","জালালাবাদ","শাহপরান","মোগলাবাজার","দক্ষিণ সুরমা","এয়ারপোর্ট"],
    "রংপুর সিটি (মহানগর)": ["কোতোয়ালী","তাজহাট","মাহিগঞ্জ"],
    "গাজীপুর সিটি (মহানগর)": ["গাজীপুর সদর","টঙ্গী পূর্ব","টঙ্গী পশ্চিম","পুবাইল","বাসন","কোনাবাড়ী"],
    "ময়মনসিংহ সিটি (মহানগর)": ["কোতোয়ালী","ময়মনসিংহ সদর"],
  };

  // ---- Match free-text (from GPS reverse-geocoding) to our known Division -> District -> Upazila list ----
  function matchBDLocationFromText(text){
    if(!text) return null;
    const norm = (s) => (s || '').toString().trim();
    const hay = norm(text);
    if(!hay) return null;
    let best = null;
    Object.keys(BD_LOCATIONS).forEach(division => {
      Object.keys(BD_LOCATIONS[division]).forEach(district => {
        BD_LOCATIONS[division][district].forEach(upazila => {
          const upzShort = upazila.replace(/\s*\(.*\)/,'').trim();
          if(hay.includes(upzShort) || hay.includes(upazila)){
            best = { division, district, upazila };
          } else if(!best && hay.includes(district)){
            best = { division, district, upazila: upazila };
          }
        });
      });
    });
    return best;
  }

  function getThanasFor(upazila){
    if(!upazila) return [];
    return BD_METRO_THANAS[upazila] || [upazila.replace(' সদর','') + ' থানা'];
  }

  function bdFillSelect(sel, items, placeholder){
    sel.innerHTML = '<option value="">' + placeholder + '</option>' + items.map(v => \`<option value="\${v}">\${v}</option>\`).join('');
    sel.disabled = items.length === 0;
  }

  function setupBdLocationCascade(divisionId, districtId, upazilaId, thanaId){
    const divSel = document.getElementById(divisionId);
    const distSel = document.getElementById(districtId);
    const upzSel = document.getElementById(upazilaId);
    const thanaSel = thanaId ? document.getElementById(thanaId) : null;
    if(!divSel || !distSel || !upzSel) return;
    divSel.addEventListener('change', () => {
      const districts = Object.keys(BD_LOCATIONS[divSel.value] || {});
      bdFillSelect(distSel, districts, 'জেলা বাছাই করুন');
      bdFillSelect(upzSel, [], 'আগে জেলা বাছাই করুন');
      if(thanaSel) bdFillSelect(thanaSel, [], 'আগে উপজেলা বাছাই করুন');
    });
    distSel.addEventListener('change', () => {
      const upazilas = (BD_LOCATIONS[divSel.value] || {})[distSel.value] || [];
      bdFillSelect(upzSel, upazilas, 'উপজেলা বাছাই করুন');
      if(thanaSel) bdFillSelect(thanaSel, [], 'আগে উপজেলা বাছাই করুন');
    });
    if(thanaSel){
      upzSel.addEventListener('change', () => {
        bdFillSelect(thanaSel, getThanasFor(upzSel.value), 'থানা বাছাই করুন');
      });
    }
  }

  function presetBdLocationCascade(divisionId, districtId, upazilaId, thanaId, addr){
    if(!addr) return;
    const divSel = document.getElementById(divisionId);
    const distSel = document.getElementById(districtId);
    const upzSel = document.getElementById(upazilaId);
    const thanaSel = thanaId ? document.getElementById(thanaId) : null;
    if(!divSel || !distSel || !upzSel) return;
    divSel.value = addr.division || '';
    const districts = Object.keys(BD_LOCATIONS[divSel.value] || {});
    bdFillSelect(distSel, districts, 'জেলা বাছাই করুন');
    distSel.value = addr.district || '';
    const upazilas = (BD_LOCATIONS[divSel.value] || {})[distSel.value] || [];
    bdFillSelect(upzSel, upazilas, 'উপজেলা বাছাই করুন');
    upzSel.value = addr.upazila || '';
    if(thanaSel){
      bdFillSelect(thanaSel, getThanasFor(upzSel.value), 'থানা বাছাই করুন');
      thanaSel.value = addr.thana || '';
    }
  }

  function resetBdLocationCascade(divisionId, districtId, upazilaId, thanaId){
    const distSel = document.getElementById(districtId);
    const upzSel = document.getElementById(upazilaId);
    const thanaSel = thanaId ? document.getElementById(thanaId) : null;
    document.getElementById(divisionId).value = '';
    bdFillSelect(distSel, [], 'আগে বিভাগ বাছাই করুন');
    bdFillSelect(upzSel, [], 'আগে জেলা বাছাই করুন');
    if(thanaSel) bdFillSelect(thanaSel, [], 'আগে উপজেলা বাছাই করুন');
  }

  let idCounter = 1;
  const catalog = [
    { category: "বেসিক", items: [
      { icon:"🎧", name:"ইয়ারফোন", extra:25, size:"ফ্রি সাইজ (ইউনিভার্সাল)", usage:"গান শোনা, কল রিসিভ, দৈনন্দিন ব্যবহার", quality:"৮ ঘণ্টা ব্যাটারি ব্যাকআপ, ক্লিয়ার সাউন্ড", stock:"স্টকে আছে (৩৫+)", desc:"হালকা ওজনের ইন-ইয়ার ইয়ারফোন, রোজকার ব্যবহারের জন্য উপযোগী।", views:["সামনে থেকে","পেছন থেকে","প্যাকেজিং","ব্যবহারের দৃশ্য"] },
      { icon:"🧴", name:"ওয়াটার বোতল", extra:15, size:"১ লিটার", usage:"পানি, জুস বহনের জন্য", quality:"লিক-প্রুফ, BPA ফ্রি প্লাস্টিক", stock:"স্টকে আছে (৫০+)", desc:"১ লিটার ধারণক্ষমতার লিক-প্রুফ বোতল।", views:["সামনে থেকে","ঢাকনা","সাইজ কম্পেয়ার","ব্যবহারের দৃশ্য"] },
      { icon:"🕶️", name:"সানগ্লাস", extra:35, discountPct:15, regularPrice:55, size:"ফ্রি সাইজ", usage:"রোদে বাইরে বের হওয়ার সময়", quality:"UV৪০০ প্রোটেকশন, স্ক্র্যাচ-রেজিস্ট্যান্ট", stock:"স্টকে আছে (২০+)", desc:"UV প্রোটেকশনসহ ক্যাজুয়াল ডিজাইনের সানগ্লাস।", views:["সামনে থেকে","সাইড ভিউ","কেসসহ","পরিহিত অবস্থায়"] },
      { icon:"🎒", name:"ব্যাকপ্যাক", extra:60, size:"২৫ লিটার", usage:"স্কুল, কলেজ, অফিস ব্যাগ হিসেবে", quality:"ওয়াটার-রেজিস্ট্যান্ট ফেব্রিক, পাডেড স্ট্র্যাপ", stock:"স্টকে আছে (১৫+)", desc:"স্কুল-কলেজ বা অফিসের জন্য ওয়াটার-রেজিস্ট্যান্ট ব্যাগ।", views:["সামনে থেকে","পেছন থেকে","ভেতরের কম্পার্টমেন্ট","পরিহিত অবস্থায়"] },
      { icon:"🔋", name:"পাওয়ার ব্যাংক", extra:70, discountPct:10, regularPrice:90, size:"১০,০০০ mAh", usage:"মোবাইল, ইয়ারবাড চার্জ করার জন্য", quality:"ফাস্ট চার্জিং সাপোর্ট, ডুয়াল আউটপুট", stock:"স্টকে আছে (২২+)", desc:"১০,০০০ mAh ক্ষমতার দ্রুত চার্জিং পাওয়ার ব্যাংক।", views:["সামনে থেকে","পোর্ট ভিউ","চার্জিং অবস্থায়","প্যাকেজিং"] },
      { icon:"⌚", name:"স্মার্ট ব্যান্ড", extra:80, size:"এডজাস্টেবল স্ট্র্যাপ (১৫-২২ সেমি)", usage:"স্টেপ কাউন্ট, হার্ট রেট মনিটরিং", quality:"IP৬৭ ওয়াটার রেজিস্ট্যান্ট, ৭ দিন ব্যাটারি", stock:"স্টকে আছে (১৮+)", desc:"হার্ট রেট ও স্টেপ কাউন্টারসহ বেসিক ফিটনেস ব্যান্ড।", views:["ডায়াল ভিউ","স্ট্র্যাপ ভিউ","চার্জিং","পরিহিত অবস্থায়"] },
    ]},
    { category: "ইলেকট্রনিক্স", items: [
      { icon:"🔊", name:"ব্লুটুথ স্পিকার", extra:90, size:"মাঝারি (১২x১২ সেমি)", usage:"বাসায় বা বাইরে মিউজিক শোনার জন্য", quality:"৮ ঘণ্টা ব্যাকআপ, ওয়াটার-স্প্ল্যাশ প্রুফ", stock:"স্টকে আছে (১২+)", desc:"পোর্টেবল স্পিকার, ব্যাটারি ব্যাকআপ ৮ ঘণ্টা।", views:["সামনে থেকে","পেছনের পোর্ট","সাইজ কম্পেয়ার","ব্যবহারের দৃশ্য"] },
      { icon:"☕", name:"কফি মেকার", extra:100, size:"কম্প্যাক্ট (২ কাপ)", usage:"বাসায় দ্রুত কফি তৈরির জন্য", quality:"স্টেইনলেস স্টিল বডি, অটো শাট-অফ", stock:"স্টকে আছে (৮+)", desc:"ছোট পরিসরের জন্য উপযুক্ত কম্প্যাক্ট কফি মেকার।", views:["সামনে থেকে","ভেতরের অংশ","ব্যবহারের দৃশ্য","প্যাকেজিং"] },
      { icon:"🎮", name:"গেম প্যাড", extra:95, size:"স্ট্যান্ডার্ড কন্ট্রোলার সাইজ", usage:"PC ও মোবাইল গেমিং", quality:"ওয়্যারলেস কানেকশন, ভাইব্রেশন ফিডব্যাক", stock:"স্টকে আছে (১৪+)", desc:"USB সংযোগসহ ওয়্যারলেস গেমিং কন্ট্রোলার।", views:["সামনে থেকে","গ্রিপ ভিউ","কানেক্টিভিটি","ব্যবহারের দৃশ্য"] },
      { icon:"📷", name:"অ্যাকশন ক্যাম", extra:130, size:"কম্প্যাক্ট (৬x৩ সেমি)", usage:"ভ্রমণ, স্পোর্টস ভিডিও ধারণ", quality:"HD রেজোলিউশন, ওয়াটারপ্রুফ কেস সহ", stock:"স্টকে আছে (৬+)", desc:"ওয়াটারপ্রুফ কেসসহ HD অ্যাকশন ক্যামেরা।", views:["সামনে থেকে","কেসসহ","মাউন্ট করা অবস্থায়","প্যাকেজিং"], videoUrl:"https://www.youtube.com/watch?v=jNQXAC9IVRw" },
    ]},
    { category: "প্রিমিয়াম", items: [
      { icon:"📱", name:"স্মার্টফোন কভার সেট", extra:140, size:"মডেল অনুযায়ী (৩টি সাইজ অপশন)", usage:"ফোন প্রোটেকশন ও স্টাইলিং", quality:"শকপ্রুফ সিলিকন, ৩টি ডিজাইন", stock:"স্টকে আছে (২৫+)", desc:"৩টি ডিজাইনের প্রিমিয়াম প্রোটেক্টিভ কভার সেট।", views:["সেট ভিউ","একক কভার","ফোনে লাগানো","প্যাকেজিং"] },
      { icon:"💼", name:"ল্যাপটপ ব্যাগ", extra:150, discountPct:20, regularPrice:195, size:"১৫.৬ ইঞ্চি পর্যন্ত ল্যাপটপ", usage:"অফিস, ট্র্যাভেলের জন্য ল্যাপটপ বহন", quality:"পাডেড কম্পার্টমেন্ট, ওয়াটার-রেজিস্ট্যান্ট", stock:"স্টকে আছে (৯+)", desc:"পাডেড কম্পার্টমেন্টসহ প্রফেশনাল ল্যাপটপ ব্যাগ।", views:["সামনে থেকে","ভেতরের কম্পার্টমেন্ট","পেছন থেকে","পরিহিত অবস্থায়"] },
      { icon:"📺", name:"মিনি প্রজেক্টর", extra:180, size:"কম্প্যাক্ট (১৮x১৮ সেমি)", usage:"হোম থিয়েটার, প্রেজেন্টেশন", quality:"HD আউটপুট, বিল্ট-ইন স্পিকার", stock:"স্টকে আছে (৫+)", desc:"হোম এন্টারটেইনমেন্টের জন্য পোর্টেবল LED প্রজেক্টর।", views:["সামনে থেকে","পোর্ট ভিউ","প্রজেকশন অবস্থায়","প্যাকেজিং"] },
      { icon:"🚁", name:"মিনি ড্রোন", extra:200, size:"ভাঁজযোগ্য, হাতের তালু সমান", usage:"ফটোগ্রাফি, শখের উড্ডয়ন", quality:"HD ক্যামেরা, ১৫ মিনিট ফ্লাইট টাইম", stock:"স্টকে আছে (৪+)", desc:"ক্যামেরাসহ বিগিনার-ফ্রেন্ডলি মিনি ড্রোন।", views:["সামনে থেকে","ভাঁজ করা অবস্থায়","ক্যামেরা ক্লোজ-আপ","উড্ডয়ন অবস্থায়"] },
    ]},
    { category: "ফ্রি", items: [
      { icon:"🔑", name:"কী-চেইন", extra:0, size:"স্ট্যান্ডার্ড", usage:"চাবি সংরক্ষণ, ব্যাগ ডেকোরেশন", quality:"মেটাল বডি, মরিচারোধী", stock:"স্টকে আছে (১০০+)", desc:"শুধুমাত্র পয়েন্ট দিয়েই সংগ্রহ করা যাবে — কোনো টাকা লাগবে না।", views:["সামনে থেকে","রিং ভিউ","ব্যবহারের দৃশ্য","প্যাকেজিং"] },
      { icon:"🏷️", name:"স্টিকার প্যাক", extra:0, size:"১০ পিস প্যাক", usage:"ল্যাপটপ, বোতল ডেকোরেশন", quality:"ওয়াটারপ্রুফ ভিনাইল স্টিকার", stock:"স্টকে আছে (৮০+)", desc:"শুধুমাত্র পয়েন্ট দিয়েই সংগ্রহ করা যাবে — কোনো টাকা লাগবে না।", views:["প্যাক ভিউ","একক ডিজাইন","লাগানো অবস্থায়","প্যাকেজিং"] },
      { icon:"📒", name:"নোটবুক", extra:0, size:"A৫ (১০০ পাতা)", usage:"লেখালেখি, নোট রাখা", quality:"রুলড পেজ, হার্ড কভার", stock:"স্টকে আছে (৬০+)", desc:"শুধুমাত্র পয়েন্ট দিয়েই সংগ্রহ করা যাবে — কোনো টাকা লাগবে না।", views:["কভার ভিউ","ভেতরের পাতা","সাইজ কম্পেয়ার","প্যাকেজিং"] },
    ]},
  ];

  // flatten + assign ids
  const allProducts = [];
  const demoLocations = [
    {division:'ঢাকা', district:'ঢাকা', upazila:'ধামরাই', area:'সুতিপাড়া'},
    {division:'ঢাকা', district:'ঢাকা', upazila:'সাভার', area:'বাজার এলাকা'},
    {division:'ঢাকা', district:'গাজীপুর', upazila:'গাজীপুর সদর', area:'জয়দেবপুর'},
    {division:'চট্টগ্রাম', district:'চট্টগ্রাম', upazila:'পাঁচলাইশ', area:'জিইসি মোড়'},
    {division:'চট্টগ্রাম', district:'কক্সবাজার', upazila:'কক্সবাজার সদর', area:'লাবণী পয়েন্ট'},
    {division:'রাজশাহী', district:'রাজশাহী', upazila:'বোয়ালিয়া', area:'সাহেব বাজার'},
    {division:'খুলনা', district:'খুলনা', upazila:'সোনাডাঙ্গা', area:'ময়লাপোতা'},
    {division:'সিলেট', district:'সিলেট', upazila:'সিলেট সদর', area:'জিন্দাবাজার'},
  ];
  let demoLocIdx = 0;
  catalog.forEach(group => group.items.forEach(item => {
    item.id = idCounter++; item.category = group.category; item.location = demoLocations[demoLocIdx % demoLocations.length]; demoLocIdx++;
    allProducts.push(item);
  }));

  // ---------- state ----------
  let activeCategory = "সব";
  let searchTerm = "";
  let cart = [];           // {id, qty}
  let savedProductIds = new Set();
  let followedSellerIds = new Set();
  let followedSellerObjs = new Map(); // id -> seller object, so the dashboard can show names/avatars
  let likedPageIds = new Set();
  let likedPageObjs = new Map();
  let viewedProductIds = []; // most-recently-viewed first
  let myOrders = [];
  let orderIdCounter = 1;

  // ---------- quick "buy now" order + right-side orders panel ----------
  const ordersPanel = document.getElementById('ordersPanel');
  const ordersPanelOverlay = document.getElementById('ordersPanelOverlay');
  const ordersPanelTab = document.getElementById('ordersPanelTab');
  const ordersPanelList = document.getElementById('ordersPanelList');
  function renderOrdersPanel(){
    if(myOrders.length === 0){
      ordersPanelList.innerHTML = '<div class="op-empty">🧾 এখনো কোনো অর্ডার নেই।</div>';
      return;
    }
    // ---- কার্টের মতোই প্যাটার্নে (ছবি/আইকন + নাম + দাম) প্রতিটি অর্ডারের আইটেম দেখানো হয় ----
    ordersPanelList.innerHTML = myOrders.map(o => {
      const itemsHtml = o.items.map(it => {
        const name = (typeof it === 'string') ? it : it.name;
        const id = (typeof it === 'string') ? null : it.id;
        const p = id != null ? findAnyProduct(id) : null;
        const thumb = p
          ? (p.image ? \`<img src="\${p.image}" style="width:100%;height:100%;object-fit:cover;border-radius:10px;">\` : p.icon)
          : '🧾';
        const priceHtml = p ? cartLinePrice(p).priceHtml : '';
        return \`
          <div class="cart-item">
            <div class="th">\${thumb}</div>
            <div class="info">
              <div class="n\${id != null ? ' op-item-link' : ''}"\${id != null ? \` data-pid="\${id}"\` : ''}>\${name}</div>
              \${priceHtml ? \`<div class="p">\${priceHtml}</div>\` : ''}
            </div>
          </div>\`;
      }).join('');
      return \`
      <div class="op-item">
        <div class="op-meta"><span>\${o.id} • \${o.date}</span><span class="op-status">\${o.status}</span></div>
        \${itemsHtml}
        <div class="op-total-row"><span>সর্বমোট</span><span>৳ \${toBn(o.total)}</span></div>
      </div>
    \`;
    }).join('');
    ordersPanelList.querySelectorAll('.op-item-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.stopPropagation();
        const item = findAnyProduct(link.dataset.pid);
        if(!item) return;
        closeOrdersPanel();
        openModal(item);
      });
    });
  }
  function openOrdersPanel(){
    renderOrdersPanel();
    ordersPanel.classList.add('show');
    ordersPanelOverlay.classList.add('show');
  }
  function closeOrdersPanel(){
    ordersPanel.classList.remove('show');
    ordersPanelOverlay.classList.remove('show');
  }
  document.getElementById('closeOrdersPanel').addEventListener('click', closeOrdersPanel);
  ordersPanelOverlay.addEventListener('click', closeOrdersPanel);
  ordersPanelTab.addEventListener('click', openOrdersPanel);
  function quickOrder(item, qty){
    qty = qty || 1;
    const price = itemPrice(item) * qty;
    const seller = item.seller || officialSeller;
    myOrders.unshift({
      id: 'ORD-' + (orderIdCounter++),
      date: new Date().toLocaleDateString('bn-BD'),
      timestamp: Date.now(),
      seller, items: [item.name + (qty > 1 ? \` × \${toBn(qty)}\` : '')], total: price,
      payType: 'cod', paidNow: 0, dueOnDelivery: price,
      status: 'প্রসেসিং হচ্ছে',
      isGift: false, giftRecipient: null,
      address: currentUser.address || null,
      courier: 'সুন্দরবন',
    });
    showToast(\`✅ "\${item.name}" সফলভাবে অর্ডার হয়েছে!\`);
    openOrdersPanel();
  }
  let sellerThreads = new Map(); // sellerId -> {seller, messages:[{from,text,time}]}
  let myReviewsGiven = [];
  let priceDropFeed = [];  // {productId, productName, thumb, icon, oldPrice, newPrice, drop, pct, timestamp, date, sellerName, savedByUser}
  let newPostsFeed = [];   // posts from followed sellers
  let dealReceipts = [];
  let sellerIsPremium = false; // premium members can export the "viewed but not ordered" list to Excel/CSV
  let nearMeActive = false;
  let nearMeLocation = null; // {division, district, upazila}
  function isSaved(id){ return savedProductIds.has(String(id)); }
  function isFollowed(id){ return followedSellerIds.has(String(id)); }
  function toggleSaveProduct(item){
    const key = String(item.id);
    if(savedProductIds.has(key)){ savedProductIds.delete(key); showToast('☆ সেভ তালিকা থেকে সরানো হয়েছে।'); }
    else { savedProductIds.add(key); showToast('❤️ পণ্যটি সেভ করা হয়েছে — দাম কমলে নোটিফিকেশন পাবেন।'); }
    renderCatalog();
    if(currentItem && currentItem.id === item.id) refreshSaveButton();
  }
  function toggleFollowSeller(seller){
    if(!seller || !seller.id) return;
    const key = String(seller.id);
    if(followedSellerIds.has(key)){ followedSellerIds.delete(key); followedSellerObjs.delete(key); showToast('বিক্রেতা আনফলো করা হয়েছে।'); }
    else { followedSellerIds.add(key); followedSellerObjs.set(key, seller); showToast('✅ ' + seller.name + ' কে ফলো করা হয়েছে — নতুন পোস্ট দিলে জানতে পারবেন।'); }
    refreshFollowButtons(seller);
  }
  function toggleLikePage(seller){
    if(!seller || !seller.id) return;
    const key = String(seller.id);
    if(likedPageIds.has(key)){ likedPageIds.delete(key); likedPageObjs.delete(key); showToast('☆ পেজ থেকে লাইক তুলে নেওয়া হয়েছে।'); }
    else { likedPageIds.add(key); likedPageObjs.set(key, seller); showToast('👍 ' + seller.name + ' পেজটি লাইক করেছেন।'); }
    refreshLikeButtons(seller);
  }
  function refreshLikeButtons(seller){
    const on = seller && likedPageIds.has(String(seller.id));
    [document.getElementById('mLikeBtn'), document.getElementById('vLikeBtn')].forEach(btn => {
      if(!btn) return;
      btn.classList.toggle('liked', !!on);
      btn.textContent = on ? '👍 লাইক করা হয়েছে' : '👍 পেজ লাইক করুন';
    });
  }
  function refreshFollowButtons(seller){
    const on = seller && isFollowed(seller.id);
    [document.getElementById('mFollowBtn'), document.getElementById('vFollowBtn')].forEach(btn => {
      if(!btn) return;
      btn.classList.toggle('following', !!on);
      btn.textContent = on ? '★ Following' : '☆ Follow Seller';
    });
  }
  function refreshSaveButton(){
    const btn = document.getElementById('mSaveBtn');
    if(!btn || !currentItem) return;
    const on = isSaved(currentItem.id);
    btn.classList.toggle('saved', on);
    btn.textContent = on ? '♥ Saved' : '♡ Save';
  }
  let addedMoney = 0;      // real wallet balance, only changes via Add Money flow

  // ---------- header stats ----------
  document.getElementById('totalCountChip').textContent = toBn(allProducts.length);

  // ---------- shared category list (same order as "পোস্ট করুন" categories) ----------
  const postCategories = [
    {key:'dress', icon:'👗', label:'পোশাক'},
    {key:'shoes', icon:'👟', label:'জুতা'},
    {key:'watch', icon:'⌚', label:'ঘড়ি'},
    {key:'book', icon:'📚', label:'বই'},
    {key:'stationery', icon:'✏️', label:'স্টেশনারি'},
    {key:'bag', icon:'🎒', label:'ব্যাগ'},
    {key:'electronics', icon:'🔌', label:'ইলেকট্রনিক্স'},
    {key:'cosmetics', icon:'💄', label:'কসমেটিক্স'},
    {key:'ornaments', icon:'💍', label:'অলংকার'},
    {key:'mobile', icon:'📱', label:'মোবাইল ও ট্যাবলেট'},
    {key:'computer', icon:'💻', label:'কম্পিউটার ও ল্যাপটপ'},
    {key:'camera', icon:'📷', label:'ক্যামেরা ও গ্যাজেট'},
    {key:'appliance', icon:'🧺', label:'হোম অ্যাপ্লায়েন্স'},
    {key:'toys_baby', icon:'🧸', label:'খেলনা ও বেবি প্রোডাক্ট'},
    {key:'sports', icon:'⚽', label:'স্পোর্টস ও ফিটনেস'},
    {key:'groceries', icon:'🛒', label:'মুদি ও খাদ্যপণ্য'},
    {key:'musical', icon:'🎸', label:'বাদ্যযন্ত্র'},
    {key:'health', icon:'💊', label:'স্বাস্থ্য ও ব্যক্তিগত পরিচর্যা'},
    {key:'gaming', icon:'🎮', label:'গেমিং প্রোডাক্ট'},
    {key:'combo', icon:'🧩', label:'কম্বো প্রোডাক্ট'},
    {key:'others', icon:'📦', label:'অন্যান্য'},
  ];

  // ---------- category menu ----------
  const catMenu = document.getElementById('catMenu');
  const categories = ["সব", ...catalog.map(c => c.category)];
  categories.forEach(cat => {
    const b = document.createElement('button');
    b.className = 'cat-btn' + (cat === activeCategory ? ' active' : '');
    b.textContent = cat;
    b.addEventListener('click', () => { activeCategory = cat; refreshCatMenu(); renderCatalog(); });
    catMenu.appendChild(b);
  });
  function refreshCatMenu(){
    [...catMenu.children].forEach(b => b.classList.toggle('active', b.textContent === activeCategory));
    document.getElementById('catalogTitle').textContent = activeCategory === "সব" ? "" : activeCategory + " ক্যাটাগরি";
    [...document.querySelectorAll('.yb-cat-dropdown .sc-item')].forEach(b => b.classList.toggle('active', b.textContent === activeCategory));
    if(ybCatSelect.value !== activeCategory) ybCatSelect.value = activeCategory;
  }
  function filterByCategory(cat){
    activeCategory = cat; refreshCatMenu(); renderCatalog();
    const target = document.getElementById('catalog');
    if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
  }
  window.filterByCategory = filterByCategory;

  // ---------- category page (opens like the product-details page, lists every post under a category) ----------
  const categoryPageOverlay = document.getElementById('categoryPageOverlay');
  function itemsForCategory(label){
    const items = [];
    catalog.forEach(g => { if(g.category === label) items.push(...g.items); });
    return items;
  }
  function openCategoryPage(label){
    const meta = postCategories.find(c => c.label === label);
    document.getElementById('cpIcon').textContent = meta ? meta.icon : '🗂️';
    document.getElementById('cpTitle').textContent = label;
    const items = itemsForCategory(label);
    document.getElementById('cpSub').textContent = toBn(items.length) + 'টি পোস্ট পাওয়া গেছে';
    const grid = document.getElementById('cpGrid');
    grid.innerHTML = '';
    if(items.length === 0){
      grid.innerHTML = '<div style="padding:40px 0; text-align:center; color:var(--muted); font-size:13.5px; grid-column:1/-1;">এই ক্যাটাগরিতে এখনো কোনো পোস্ট নেই।</div>';
    } else {
      items.forEach(item => grid.appendChild(buildCard(item)));
    }
    categoryPageOverlay.classList.add('show');
  }
  function handleCategoryPick(cat){
    if(cat === "সব"){ filterByCategory(cat); return; }
    openCategoryPage(cat);
  }
  window.handleCategoryPick = handleCategoryPick;
  document.getElementById('closeCategoryPage').addEventListener('click', () => categoryPageOverlay.classList.remove('show'));
  categoryPageOverlay.addEventListener('click', (e) => { if(e.target === categoryPageOverlay) categoryPageOverlay.classList.remove('show'); });

  // ---------- yellow bar: "ক্যাটাগরি" dropdown ----------
  const ybCatBtn = document.getElementById('ybCatBtn');
  const ybCatDropdown = document.getElementById('ybCatDropdown');
  function buildYbCatDropdown(){
    const cats = ["সব", ...postCategories.map(c => c.label)];
    ybCatDropdown.innerHTML = '<div class="sc-label">ক্যাটাগরি বেছে নিন</div>' + cats.map(cat =>
      \`<button type="button" class="sc-item\${cat === activeCategory ? ' active' : ''}">\${cat}</button>\`
    ).join('');
    ybCatDropdown.querySelectorAll('.sc-item').forEach(btn => {
      btn.addEventListener('click', () => {
        ybCatDropdown.classList.remove('show');
        handleCategoryPick(btn.textContent);
      });
    });
  }
  buildYbCatDropdown();
  ybCatBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    ybCatDropdown.classList.toggle('show');
  });
  document.addEventListener('click', (e) => {
    if(!e.target.closest('.yb-cat-wrap')) ybCatDropdown.classList.remove('show');
  });

  // ---------- yellow bar: category select ----------
  const ybCatSelect = document.getElementById('ybCatSelect');
  function buildYbCatSelect(){
    const cats = ["সব", ...postCategories.map(c => c.label)];
    ybCatSelect.innerHTML = cats.map(cat =>
      \`<option value="\${cat}"\${cat === activeCategory ? ' selected' : ''}>\${cat}</option>\`
    ).join('');
  }
  buildYbCatSelect();
  ybCatSelect.addEventListener('change', () => {
    const val = ybCatSelect.value;
    handleCategoryPick(val);
    if(val !== "সব") ybCatSelect.value = activeCategory; // keep the select reflecting the main page's actual filter
  });

  // ---------- yellow bar: search ----------
  const ybSearchInput = document.getElementById('ybSearchInput');
  const ybSearchBtn = document.getElementById('ybSearchBtn');
  function runYbSearch(){
    searchTerm = ybSearchInput.value.trim();
    renderCatalog();
    const target = document.getElementById('catalog');
    if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
  }
  ybSearchInput.addEventListener('input', (e) => { searchTerm = e.target.value.trim(); renderCatalog(); });
  ybSearchInput.addEventListener('keydown', (e) => { if(e.key === 'Enter'){ e.preventDefault(); runYbSearch(); } });
  ybSearchBtn.addEventListener('click', runYbSearch);

  // ---------- browse by category (cards) ----------
  const browseCatGrid = document.getElementById('browseCatGrid');
  function renderBrowseCatGrid(){
    browseCatGrid.innerHTML = '';
    postCategories.forEach(cat => {
      const count = itemsForCategory(cat.label).length;
      const card = document.createElement('div');
      card.className = 'browse-cat-item';
      card.innerHTML = \`
        <div class="bc-icon-wrap">\${cat.icon}</div>
        <div class="bc-label">\${cat.label}</div>
        <div class="bc-count">\${toBn(count)}টি পোস্ট</div>
      \`;
      card.addEventListener('click', () => handleCategoryPick(cat.label));
      browseCatGrid.appendChild(card);
    });
  }
  renderBrowseCatGrid();

  // ---------- wallet balance (real add-money flow) ----------
  const addedAmountDisplay = document.getElementById('addedAmountDisplay');
  const totalCap = document.getElementById('totalCap');
  const balanceChip = document.getElementById('balanceChip');

  // ব্যালেন্স/পয়েন্ট যেকোনো সময় বদলালে — চেকআউট (পেমেন্ট) পেজ খোলা থাকলে সেটাও সাথে সাথে রিফ্রেশ ছাড়াই আপডেট হবে
  function refreshCheckoutIfOpen(){
    const cv = document.getElementById('checkoutView');
    if(cv && cv.style.display === 'block' && typeof renderPayBreakdown === 'function'){
      renderPayBreakdown();
    }
  }

  // টাকার অংক বদলালেই — মান আপডেট হওয়ার সাথে সাথে একটা ছোট্ট "bump" এফেক্ট দেখায়, যাতে বোঝা যায় এটা লাইভ/ডায়নামিক
  function setTotalCap(text){
    if(totalCap.textContent === text) return;
    totalCap.textContent = text;
    totalCap.classList.remove('bump');
    void totalCap.offsetWidth; // রিফ্লো ফোর্স — বারবার বদলালেও অ্যানিমেশন প্রতিবার নতুন করে চলে
    totalCap.classList.add('bump');
  }

  function renderBalance(){
    addedAmountDisplay.textContent = '৳ ' + toBn(addedMoney);
    setTotalCap('৳ ' + toBn(baseTaka));
    balanceChip.textContent = '৳ ' + toBn(addedMoney);
    updateAffordability();
    refreshModalStatus();
    if(typeof renderFeaturePayUI === 'function'){
      const fpWalletTxt = document.getElementById('fpWalletBalanceTxt');
      if(fpWalletTxt) renderFeaturePayUI();
    }
    refreshCheckoutIfOpen();
  }

  // ---------- point balance (real, spendable — decreases when used at checkout) ----------
  const pointsNumDisplay = document.getElementById('pointsNumDisplay');
  const pointsTakaDisplay = document.getElementById('pointsTakaDisplay');
  function renderPointsWidget(){
    pointsNumDisplay.textContent = toBn(basePoints);
    pointsTakaDisplay.textContent = '৳ ' + toBn(baseTaka);
    setTotalCap('৳ ' + toBn(baseTaka));
    refreshCheckoutIfOpen();
  }
  // পয়েন্ট খরচ করার সময় ব্যালেন্স ও টাকার মান দুটোই মিলিয়ে কমানো হয়, যাতে হিসাবে গরমিল না থাকে
  function spendPoints(pointsToSpend){
    basePoints = Math.max(0, basePoints - pointsToSpend);
    baseTaka = basePoints / POINT_RATE;
  }

  const quickAddEl = document.getElementById('quickAdd');
  [50, 100, 200, 500].forEach(amt => {
    const b = document.createElement('button');
    b.textContent = '+ ৳' + toBn(amt);
    b.addEventListener('click', () => openAddMoney(amt));
    quickAddEl.appendChild(b);
  });

  document.getElementById('openAddMoneyMain').addEventListener('click', () => openAddMoney());
  document.getElementById('addMoneyBtn').addEventListener('click', () => openAddMoney());

  // ---------- render catalog ----------
  const catalogEl = document.getElementById('catalog');
  function renderCatalog(){
    catalogEl.innerHTML = '';
    const groups = activeCategory === "সব" ? catalog : catalog.filter(g => g.category === activeCategory);
    let shown = 0;
    groups.forEach(group => {
      let filtered = group.items.filter(p => p.name.includes(searchTerm) || searchTerm === '');
      if(nearMeActive){ filtered = filtered.filter(p => locationMatches(p.location)); }
      if(filtered.length === 0) return;
      shown += filtered.length;
      const title = document.createElement('div');
      title.className = 'category-title';
      title.textContent = group.category;
      catalogEl.appendChild(title);

      const grid = document.createElement('div');
      grid.className = 'product-grid';
      filtered.forEach(item => grid.appendChild(buildCard(item)));
      catalogEl.appendChild(grid);
    });
    if(shown === 0){
      catalogEl.innerHTML = nearMeActive
        ? '<div style="padding:40px 0; text-align:center; color:var(--muted); font-size:13.5px;">📍 আপনার কাছাকাছি এলাকায় এখনো কোনো পণ্য পাওয়া যায়নি।</div>'
        : '<div style="padding:40px 0; text-align:center; color:var(--muted); font-size:13.5px;">কোনো পণ্য পাওয়া যায়নি।</div>';
    }
    updateAffordability();
  }

  function buildCard(item){
    const card = document.createElement('div');
    card.className = 'product' + (cart.some(c => c.id === item.id) ? ' in-cart' : '');
    card.dataset.productId = item.id;
    const isUserPost = !!item.isUserPost;
    const isFree = !isUserPost && item.extra === 0;
    const thumbInner = item.image ? \`<img src="\${item.image}">\` : item.icon;
    card.innerHTML = \`
      <div class="thumb">
        <button type="button" class="card-save-btn\${isSaved(item.id) ? ' saved' : ''}" data-act="save" title="Save">🔖</button>
        \${isUserPost ? '<span class="user-post-tag">📢 নতুন পোস্ট</span>' : (isFree ? \`<span class="badge free" data-extra="\${item.extra}">ফ্রি</span>\` : '')}
        \${(!isUserPost && !isFree) ? \`<span class="spend-cta">💸 ৳\${toBn(item.extra)} খরচ করুন</span>\` : ''}
        \${thumbInner}
      </div>
      <div class="in-cart-ribbon">✓ কার্টে যোগ করা হয়েছে</div>
      <div class="pbody">
        <div class="name">\${item.name}</div>
        <div class="price">\${isUserPost ? '৳ ' + toBn(item.priceOverride) : gridPriceLabel(item.extra, item.discountPct)}</div>
        \${isUserPost ? \`<span class="cond-tag">\${item.usage || ''}</span>\` : ''}
        \${isUserPost && item.negotiable ? \`<span class="negotiable-badge">🔻 দাম কমানো যাবে</span>\` : ''}
        <div class="btn-row">
          <button class="btn-cart" data-act="cart">কার্টে যোগ</button>
          <button class="btn-buy" data-act="buy">এখনই কিনুন</button>
        </div>
      </div>
    \`;
    card.addEventListener('click', (e) => {
      if(e.target.closest('.btn-row')) return;
      openModal(item);
    });
    card.querySelector('[data-act="cart"]').addEventListener('click', (e) => { e.stopPropagation(); addToCart(item); flashAdded(e.target); openDrawer(); });
    card.querySelector('[data-act="buy"]').addEventListener('click', (e) => { e.stopPropagation(); addToCart(item); goCheckout(); });
    card.querySelector('[data-act="save"]').addEventListener('click', (e) => { e.stopPropagation(); toggleSaveProduct(item); });
    return card;
  }

  function syncCartHighlight(id){
    document.querySelectorAll('[data-product-id]').forEach(el => {
      if(String(el.dataset.productId) === String(id)) el.classList.toggle('in-cart', cart.some(c => String(c.id) === String(id)));
    });
  }

  function flashAdded(btn){
    const old = btn.textContent;
    btn.textContent = '✓ যোগ হয়েছে';
    setTimeout(() => { btn.textContent = old; }, 900);
  }

  function updateAffordability(){
    const val = addedMoney;
    document.querySelectorAll('.thumb .badge').forEach(badge => {
      const extra = parseInt(badge.dataset.extra, 10);
      if(extra === 0) return; // free items keep their own badge
      if(val >= extra){ badge.textContent = '✓'; badge.classList.remove('need'); badge.classList.add('open'); }
      else { badge.textContent = 'আরও ৳' + toBn(extra - val); badge.classList.remove('open'); badge.classList.add('need'); }
    });
  }

  // ---------- product modal ----------
  const overlay = document.getElementById('overlay');
  const mainImage = document.getElementById('mainImage');
  const thumbRow = document.getElementById('thumbRow');
  let currentItem = null;
  let modalQty = 1;
  function updateModalQtyDisplay(){
    const el = document.getElementById('mQtyVal');
    if(el) el.textContent = toBn(modalQty);
  }
  document.getElementById('mQtyDec').addEventListener('click', () => {
    if(modalQty > 1){ modalQty -= 1; updateModalQtyDisplay(); }
  });
  document.getElementById('mQtyInc').addEventListener('click', () => {
    modalQty += 1; updateModalQtyDisplay();
  });

  function openModal(item){
    currentItem = item;
    trackViewedProduct(item);
    modalQty = 1;
    updateModalQtyDisplay();
    document.getElementById('mName').textContent = item.name;
    document.getElementById('mDesc').textContent = item.desc;
    document.getElementById('mSize').textContent = item.size;
    document.getElementById('mUsage').textContent = item.usage;
    document.getElementById('mQuality').textContent = item.quality;
    document.getElementById('mStock').textContent = item.stock;
    document.getElementById('mPriceLine').innerHTML = item.isUserPost ? ('৳ ' + toBn(item.priceOverride)) : priceLabel(item.extra, item.discountPct, item.regularPrice);

    const videoBox = document.getElementById('mVideoBox');
    const videoFrame = document.getElementById('mVideoFrame');
    const embedUrl = getYoutubeEmbedUrl(item.videoUrl);
    if(embedUrl){
      videoBox.style.display = 'block';
      videoFrame.innerHTML = \`<iframe src="\${embedUrl}" title="প্রোডাক্ট ভিডিও" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>\`;
    } else {
      videoBox.style.display = 'none';
      videoFrame.innerHTML = '';
    }

    const offerBox = document.getElementById('mOfferBox');
    if(item.offerReason){
      offerBox.style.display = 'flex';
      document.getElementById('mOfferReason').textContent = item.offerReason;
    } else {
      offerBox.style.display = 'none';
    }

    const negoBox = document.getElementById('mNegotiateBox');
    if(item.isUserPost && item.negotiable){
      document.getElementById('mOfferInput').value = '';
      const ownerPost = userPosts.find(x => x.id === item.postId);
      const mine = renderNegotiatedPriceCard(item, ownerPost);
      // মেয়াদ চলাকালীন অথবা অনুমোদিত অনুরোধ থাকলে নতুন করে দাম প্রস্তাবের ফর্ম দেখানোর দরকার নেই
      negoBox.classList.toggle('show', !mine || mine.status === 'declined');
    } else {
      negoBox.classList.remove('show');
      document.getElementById('mNegotiatedCard').classList.remove('show');
    }

    renderSellerCard(item.seller || officialSeller);
    refreshSaveButton();

    const imgHtml = item.image ? \`<img src="\${item.image}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;">\` : '';
    mainImage.innerHTML = imgHtml || item.icon;
    if(!imgHtml) mainImage.textContent = item.icon;
    thumbRow.innerHTML = '';
    item.views.forEach((label, i) => {
      const t = document.createElement('div');
      t.className = 't' + (i === 0 ? ' active' : '');
      t.textContent = item.icon;
      t.title = label;
      t.addEventListener('click', () => {
        [...thumbRow.children].forEach(c => c.classList.remove('active'));
        t.classList.add('active');
        mainImage.innerHTML = imgHtml || item.icon;
      });
      thumbRow.appendChild(t);
    });

    refreshModalStatus();
    overlay.classList.add('show');
  }
  function refreshModalStatus(){
    if(!currentItem) return;
    const statusEl = document.getElementById('mStatus');
    if(currentItem.isUserPost){
      statusEl.style.display = '';
      statusEl.textContent = '✓ এখনই কেনার যোগ্য (ইউজার পোস্ট করা পণ্য)';
      statusEl.style.color = 'var(--green)';
      return;
    }
    const val = addedMoney;
    if(currentItem.extra === 0 || val >= currentItem.extra){
      statusEl.style.display = '';
      statusEl.textContent = '✓ এখনই কেনার যোগ্য';
      statusEl.style.color = 'var(--green)';
    } else {
      statusEl.style.display = 'none';
      statusEl.textContent = '';
    }
  }
  // ---- price negotiation: buyer sends a request, shown as pending/accepted/declined ----
  // মূল দামের ঠিক নিচে আধুনিক একটা কার্ডে দেখায়: মূল দাম কাটা, কমানো টাকা, ও চূড়ান্ত টাকা
  function renderNegotiatedPriceCard(item, post){
    const card = document.getElementById('mNegotiatedCard');
    const mine = post && post.priceRequests && [...post.priceRequests].reverse().find(r => r.buyerId === currentUser.id);
    if(!mine){ card.classList.remove('show'); card.innerHTML = ''; return null; }

    const original = item.priceOverride;
    const proposed = mine.price;
    const discount = Math.max(original - proposed, 0);
    const finalPrice = original - discount;

    let statusClass, icon, title, sub;
    if(mine.status === 'pending'){
      statusClass = 'pending'; icon = '⏳';
      title = 'আপনার প্রস্তাব বিক্রেতার কাছে পাঠানো হয়েছে — অনুমোদনের অপেক্ষায়';
      sub = 'বিক্রেতা গ্রহণ করলেই এখানে ও নোটিফিকেশনে সাথে সাথে জানতে পারবেন।';
    } else if(mine.status === 'accepted'){
      statusClass = 'accepted'; icon = '✅';
      title = 'বিক্রেতা আপনার প্রস্তাবিত দামে রাজি হয়েছেন!';
      sub = 'এই দামেই কেনা যাবে — নিচে বিক্রেতার প্রোফাইল থেকে সরাসরি কল/মেসেজ করে অর্ডার নিশ্চিত করুন।';
    } else {
      statusClass = 'declined'; icon = '❌';
      title = 'বিক্রেতা এই দামে রাজি হননি';
      sub = 'চিন্তা নেই — নিচে থেকে নতুন একটি দাম প্রস্তাব করে আবার চেষ্টা করতে পারেন।';
    }

    card.className = 'negotiated-price-card show ' + statusClass;
    card.innerHTML = \`
      <div class="npc-top \${statusClass}">\${icon} \${title}</div>
      <div class="npc-price-row">
        <span class="npc-strike">৳\${toBn(original)}</span>
        <span class="npc-op">−</span>
        <span class="npc-discount">৳\${toBn(discount)}</span>
        <span class="npc-op">=</span>
        <span class="npc-final">৳\${toBn(finalPrice)}</span>
      </div>
      <div class="npc-sub">\${sub}</div>
    \`;
    return mine;
  }

  document.getElementById('mSendOfferBtn').addEventListener('click', () => {
    if(!currentItem || !currentItem.isUserPost || !currentItem.negotiable) return;
    const val = parseInt(document.getElementById('mOfferInput').value, 10);
    if(!val || val <= 0){ alert('আপনার প্রস্তাবিত দাম লিখুন।'); return; }
    const post = userPosts.find(x => x.id === currentItem.postId);
    if(!post) return;
    if(!post.priceRequests) post.priceRequests = [];
    const existingPending = post.priceRequests.find(r => r.buyerId === currentUser.id && r.status === 'pending');
    if(existingPending){
      existingPending.price = val;
    } else {
      post.priceRequests.push({ id: 'REQ-' + Date.now(), buyerId: currentUser.id, buyerName: currentUser.name, buyerPhone: currentUser.phone, buyerWhatsapp: currentUser.whatsapp, price: val, status: 'pending', createdAt: Date.now() });
    }
    document.getElementById('mOfferInput').value = '';
    const mine = renderNegotiatedPriceCard(currentItem, post);
    document.getElementById('mNegotiateBox').classList.toggle('show', !mine || mine.status === 'declined');
    showToast('✅ আপনার প্রস্তাবিত দাম ৳' + toBn(val) + ' বিক্রেতার কাছে পাঠানো হয়েছে — গ্রহণ করলে আপনি নোটিফিকেশনে জানতে পারবেন।');
  });

  document.getElementById('closeModal').addEventListener('click', () => overlay.classList.remove('show'));
  overlay.addEventListener('click', (e) => { if(e.target === overlay) overlay.classList.remove('show'); });
  document.getElementById('mAddCart').addEventListener('click', () => { addToCart(currentItem, modalQty); overlay.classList.remove('show'); openDrawer(); });
  document.getElementById('mBuyNow').addEventListener('click', () => { addToCart(currentItem, modalQty); overlay.classList.remove('show'); goCheckout(); });
  document.getElementById('mSaveBtn').addEventListener('click', () => { if(currentItem) toggleSaveProduct(currentItem); });
  document.getElementById('mFollowBtn').addEventListener('click', () => { if(mCurrentSeller) toggleFollowSeller(mCurrentSeller); });
  document.getElementById('vFollowBtn').addEventListener('click', () => { if(currentVendorSeller) toggleFollowSeller(currentVendorSeller); });
  document.getElementById('mLikeBtn').addEventListener('click', () => { if(mCurrentSeller) toggleLikePage(mCurrentSeller); });
  document.getElementById('vLikeBtn').addEventListener('click', () => { if(currentVendorSeller) toggleLikePage(currentVendorSeller); });

  // ---------- seller / vendor profile card (inside product-details modal) ----------
  let mWhatsappRevealed = false;
  function maskPhone(num){
    // show country code + first 2 digits, mask the rest
    return num.slice(0,5) + ' ' + '•'.repeat(Math.max(num.length-5,3));
  }
  let mCurrentSeller = null;
  function renderSellerCard(seller){
    mWhatsappRevealed = false;
    mCurrentSeller = seller;
    refreshFollowButtons(seller);
    refreshLikeButtons(seller);
    const isMinimal = !!seller.isOneTime;
    document.getElementById('mSellerAvatar').textContent = seller.avatarEmoji;
    document.getElementById('mSellerName').textContent = seller.name;
    document.getElementById('mSellerId').textContent = isMinimal ? 'এক-বারের বিক্রেতা' : 'ID: ' + seller.id;
    const ratingChip = document.getElementById('mSellerRating');
    ratingChip.style.display = isMinimal ? 'none' : '';
    ratingChip.textContent = '⭐ ' + seller.rating.toFixed(1);
    const btnRow = document.querySelector('#mSellerCard .seller-btn-row');
    if(btnRow) btnRow.style.display = isMinimal ? 'none' : '';
    const isOwnProfile = seller.id === currentUser.id || myPages.some(pg => pg.id === seller.id);
    const mReportBtn = document.getElementById('mReportBtn');
    if(mReportBtn) mReportBtn.style.display = isOwnProfile ? 'none' : '';
    document.getElementById('mWhatsappMasked').textContent = maskPhone(seller.whatsapp);
    const fbBtn = document.getElementById('mFbBtn');
    const noRealFb = (!seller.fbUrl || seller.fbUrl === '#');
    fbBtn.style.display = ((seller.isOneTime || seller.isPage) && noRealFb) ? 'none' : '';
    fbBtn.href = seller.fbUrl || '#';
    document.getElementById('mSellerPanel').classList.remove('show');
  }

  // ---------- shared helpers: post list / reviews / ratings / response, reused by modal AND vendor page ----------
  function sellerPostItemsFor(seller){
    if(seller === officialSeller){
      return allProducts.slice(0, 6);
    }
    return userPosts.filter(p => p.seller && p.seller.id === seller.id).map(p => ({
      id: 'u'+p.id, isUserPost:true, icon: catIcons[p.category] || '📦', image: (p.images && p.images[0]) || null,
      name: p.title, priceOverride: p.offerPrice || p.price,
    }));
  }
  // prefix: 'sp' fills the in-modal quick panel (spPosts/spReviews/...), 'vp' fills the dedicated vendor page (vpPosts/vpReviews/...)
  function fillSellerPanels(seller, prefix){
    prefix = prefix || 'sp';
    const Cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    const posts = sellerPostItemsFor(seller);
    const postsEl = document.getElementById(prefix + 'Posts');
    postsEl.innerHTML = posts.length
      ? '<div class="sp-post-list">' + posts.map(p => \`
          <div class="sp-post-item" data-pid="\${p.id}">
            <div class="sp-post-thumb">\${p.image ? \`<img src="\${p.image}">\` : p.icon}</div>
            <div class="sp-post-info">
              <div class="sp-post-name">\${p.name}</div>
              <div class="sp-post-price">\${p.isUserPost ? '৳ ' + toBn(p.priceOverride) : compactPriceLabel(p.extra, p.discountPct)}</div>
            </div>
          </div>
        \`).join('') + '</div>'
      : '<div style="color:var(--muted);">এই বিক্রেতার এখনো কোনো পূর্বের পোস্ট নেই।</div>';
    postsEl.querySelectorAll('.sp-post-item').forEach(el => {
      el.addEventListener('click', () => {
        const pid = el.dataset.pid;
        const item = allProducts.find(p => String(p.id) === pid) || userPostAsProduct(pid);
        if(item) openModal(item);
      });
    });

    document.getElementById(prefix + 'Reviews').innerHTML = (seller.reviews.length
      ? seller.reviews.map(r => \`
          <div class="sp-review"><b>\${r.name}</b> — \${'⭐'.repeat(r.stars)}\${'☆'.repeat(5-r.stars)}<br>\${r.text}</div>
        \`).join('')
      : '<div style="color:var(--muted);">এখনো কোনো রিভিউ নেই।</div>')
      + (seller.id === currentUser.id ? '' : \`
        <div class="bd-review-form">
          <div style="font-weight:700; font-size:13px; margin-bottom:4px;">✍️ এই বিক্রেতাকে রিভিউ দিন</div>
          <div class="bd-review-stars" id="\${prefix}RevStars">
            \${[1,2,3,4,5].map(n => \`<span data-star="\${n}">★</span>\`).join('')}
          </div>
          <textarea rows="2" id="\${prefix}RevText" placeholder="আপনার অভিজ্ঞতা লিখুন..."></textarea>
          <button type="button" class="detail-btn" id="\${prefix}RevSubmit" style="margin-top:8px;">রিভিউ জমা দিন</button>
        </div>
      \`);

    if(seller.id !== currentUser.id){
      let chosenStars = 0;
      const starsEl = document.getElementById(prefix + 'RevStars');
      starsEl.querySelectorAll('span').forEach(s => {
        s.addEventListener('click', () => {
          chosenStars = parseInt(s.dataset.star, 10);
          starsEl.querySelectorAll('span').forEach(el2 => el2.classList.toggle('on', parseInt(el2.dataset.star,10) <= chosenStars));
        });
      });
      document.getElementById(prefix + 'RevSubmit').addEventListener('click', () => {
        const text = document.getElementById(prefix + 'RevText').value.trim();
        if(chosenStars === 0){ alert('কতটি স্টার দিতে চান তা বাছাই করুন।'); return; }
        if(!text){ alert('রিভিউতে কিছু লিখুন।'); return; }
        myReviewsGiven.unshift({ sellerId: seller.id, sellerName: seller.name, stars: chosenStars, text, date: new Date().toLocaleDateString('bn-BD') });
        showToast('✅ আপনার রিভিউ জমা দেওয়া হয়েছে — ধন্যবাদ!');
        document.getElementById(prefix + 'RevText').value = '';
        chosenStars = 0;
        starsEl.querySelectorAll('span').forEach(el2 => el2.classList.remove('on'));
      });
    }

    const total = Object.values(seller.ratingBreakdown).reduce((a,b)=>a+b,0);
    let ratingsHtml = \`<div style="margin-bottom:10px; font-size:14px;"><b style="font-family:'Space Grotesk',sans-serif; color:var(--gold); font-size:20px;">\${seller.rating.toFixed(1)}</b> / ৫ (\${toBn(seller.ratingCount)}টি রেটিং)</div>\`;
    [5,4,3,2,1].forEach(star => {
      const count = seller.ratingBreakdown[star] || 0;
      const pct = total ? Math.round(count/total*100) : 0;
      ratingsHtml += \`<div class="sp-rating-bar"><span>\${star}★</span><div class="bar"><div class="fill" style="width:\${pct}%;"></div></div><span>\${pct}%</span></div>\`;
    });
    document.getElementById(prefix + 'Ratings').innerHTML = ratingsHtml;

    document.getElementById(prefix + 'Response').innerHTML = \`
      <div style="margin-bottom:8px;">⚡ রেসপন্স রেট: <b style="color:var(--green);">\${seller.responseRate}</b></div>
      <div>⏱️ \${seller.responseTime}</div>
    \`;
  }

  // generic tab/button binder scoped to a container, so the modal's tabs and the vendor page's tabs never cross-toggle each other
  function bindProfileTabs(scopeEl, prefix){
    const Cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    function activate(target){
      scopeEl.querySelectorAll('.sp-tab').forEach(t => t.classList.toggle('active', t.dataset.sptab === target));
      scopeEl.querySelectorAll('.sp-panel').forEach(p => p.classList.toggle('active', p.id === prefix + Cap(target)));
    }
    scopeEl.querySelectorAll('.sp-tab').forEach(tab => {
      tab.addEventListener('click', () => activate(tab.dataset.sptab));
    });
    return activate;
  }
  const activateModalTab = bindProfileTabs(document.getElementById('mSellerPanel'), 'sp');
  const activateVendorTab = bindProfileTabs(document.getElementById('vendorOverlay'), 'vp');

  document.getElementById('mSellerTop').addEventListener('click', () => {
    if(!currentItem) return;
    openVendorProfile(currentItem.seller || officialSeller, 'posts');
  });
  document.querySelectorAll('#mSellerCard .seller-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if(!currentItem) return;
      const seller = currentItem.seller || officialSeller;
      if(btn.dataset.sp === 'report'){
        currentVendorSeller = seller;
        openReportVendor();
        return;
      }
      openVendorProfile(seller, btn.dataset.sp);
    });
  });
  document.getElementById('mWhatsappChip').addEventListener('click', () => {
    if(!currentItem) return;
    const seller = currentItem.seller || officialSeller;
    mWhatsappRevealed = !mWhatsappRevealed;
    document.getElementById('mWhatsappMasked').textContent = mWhatsappRevealed ? ('+' + seller.whatsapp) : maskPhone(seller.whatsapp);
  });
  document.getElementById('mMsgBtn').addEventListener('click', () => {
    if(!currentItem) return;
    openChat(currentItem.seller || officialSeller, currentItem);
  });
  document.getElementById('mFbBtn').addEventListener('click', (e) => {
    if(!currentItem || (currentItem.seller || officialSeller).fbUrl === '#'){
      e.preventDefault();
      showToast('📘 বিক্রেতার ফেসবুক প্রোফাইল লিংক এখানে যুক্ত থাকবে।');
    }
  });

  // ---------- compact vendor profile (opened by clicking the profile name / ID, like product-details) ----------
  const vendorOverlay = document.getElementById('vendorOverlay');
  let vWhatsappRevealed = false;
  let currentVendorSeller = null;
  let vendorOpenedFromOverlay = false;

  function openVendorProfile(seller, initialTab){
    if(!seller) return;
    currentVendorSeller = seller;
    vWhatsappRevealed = false;
    const isMinimal = !!seller.isOneTime;

    // remember whether we came from the product-details modal, so "back" feels natural
    vendorOpenedFromOverlay = overlay.classList.contains('show');
    overlay.classList.remove('show');

    document.getElementById('vSellerAvatar').textContent = seller.avatarEmoji;
    document.getElementById('vSellerName').textContent = seller.name;
    document.getElementById('vSellerId').textContent = isMinimal ? 'এক-বারের বিক্রেতা' : 'ID: ' + seller.id;
    const ratingChip = document.getElementById('vSellerRating');
    ratingChip.style.display = isMinimal ? 'none' : '';
    ratingChip.textContent = '⭐ ' + seller.rating.toFixed(1);
    document.getElementById('vStatsRow').style.display = isMinimal ? 'none' : '';

    document.getElementById('vWhatsappMasked').textContent = maskPhone(seller.whatsapp);
    const fbBtn = document.getElementById('vFbBtn');
    const noRealFb = (!seller.fbUrl || seller.fbUrl === '#');
    fbBtn.style.display = ((seller.isOneTime || seller.isPage) && noRealFb) ? 'none' : '';
    fbBtn.href = seller.fbUrl || '#';

    fillSellerPanels(seller, 'vp');
    activateVendorTab(initialTab || 'posts');
    refreshFollowButtons(seller);
    refreshLikeButtons(seller);

    const isOwnProfile = seller.id === currentUser.id || myPages.some(pg => pg.id === seller.id);
    document.getElementById('vReportBtn').style.display = isOwnProfile ? 'none' : '';

    vendorOverlay.classList.add('show');
  }
  function closeVendorProfile(){
    vendorOverlay.classList.remove('show');
    if(vendorOpenedFromOverlay && currentItem){
      overlay.classList.add('show');
    }
  }
  document.getElementById('backFromVendor').addEventListener('click', closeVendorProfile);
  vendorOverlay.addEventListener('click', (e) => { if(e.target === vendorOverlay) closeVendorProfile(); });

  document.getElementById('vWhatsappChip').addEventListener('click', () => {
    if(!currentVendorSeller) return;
    vWhatsappRevealed = !vWhatsappRevealed;
    document.getElementById('vWhatsappMasked').textContent = vWhatsappRevealed ? ('+' + currentVendorSeller.whatsapp) : maskPhone(currentVendorSeller.whatsapp);
  });
  document.getElementById('vMsgBtn').addEventListener('click', () => {
    if(!currentVendorSeller) return;
    openChat(currentVendorSeller);
  });
  document.getElementById('vFbBtn').addEventListener('click', (e) => {
    if(!currentVendorSeller || currentVendorSeller.fbUrl === '#'){
      e.preventDefault();
      showToast('📘 বিক্রেতার ফেসবুক প্রোফাইল লিংক এখানে যুক্ত থাকবে।');
    }
  });
  document.querySelectorAll('#vStatsRow .seller-btn').forEach(btn => {
    btn.addEventListener('click', () => activateVendorTab(btn.dataset.sp));
  });

  // ---------- report vendor to admin ----------
  let vendorReports = [];   // demo store: {id, sellerId, sellerName, reason, details, reportedBy, createdAt}
  const reportVendorOverlay = document.getElementById('reportVendorOverlay');
  function openReportVendor(){
    if(!currentVendorSeller) return;
    document.getElementById('rvName').textContent = currentVendorSeller.name;
    document.getElementById('rvId').textContent = currentVendorSeller.isOneTime ? 'এক-বারের বিক্রেতা' : currentVendorSeller.id;
    document.querySelectorAll('#rvReasonList input[name="rvReason"]').forEach(r => r.checked = false);
    document.querySelectorAll('#rvReasonList .report-reason-item').forEach(el => el.classList.remove('selected'));
    document.getElementById('rvDetails').value = '';
    reportVendorOverlay.classList.add('show');
  }
  function closeReportVendor(){ reportVendorOverlay.classList.remove('show'); }
  document.getElementById('vReportBtn').addEventListener('click', openReportVendor);
  document.getElementById('closeReportVendor').addEventListener('click', closeReportVendor);
  reportVendorOverlay.addEventListener('click', (e) => { if(e.target === reportVendorOverlay) closeReportVendor(); });
  document.querySelectorAll('#rvReasonList .report-reason-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('#rvReasonList .report-reason-item').forEach(el => el.classList.remove('selected'));
      item.classList.add('selected');
    });
  });
  document.getElementById('rvSubmitBtn').addEventListener('click', () => {
    if(!currentVendorSeller) return;
    const reasonInput = document.querySelector('#rvReasonList input[name="rvReason"]:checked');
    if(!reasonInput){ alert('রিপোর্টের কারণ বাছাই করুন।'); return; }
    const details = document.getElementById('rvDetails').value.trim();
    vendorReports.push({
      id: 'REPORT-' + Date.now(),
      sellerId: currentVendorSeller.id,
      sellerName: currentVendorSeller.name,
      reason: reasonInput.value,
      details,
      reportedBy: currentUser.id,
      createdAt: Date.now(),
    });
    closeReportVendor();
    showToast('✅ আপনার রিপোর্ট অ্যাডমিনের কাছে পাঠানো হয়েছে — শীঘ্রই পর্যালোচনা করে ব্যবস্থা নেওয়া হবে।');
  });

  // ---------- cart ----------
  function addToCart(item, qty){
    qty = qty && qty > 0 ? qty : 1;
    const existing = cart.find(c => c.id === item.id);
    if(existing) existing.qty += qty;
    else cart.push({ id:item.id, qty:qty });
    renderCartBadge();
    renderDrawer();
    syncCartHighlight(item.id);
    refreshCheckoutIfOpen();
  }
  function removeFromCart(id){
    cart = cart.filter(c => c.id !== id);
    renderCartBadge();
    renderDrawer();
    syncCartHighlight(id);
    refreshCheckoutIfOpen();
  }
  function changeQty(id, delta){
    const c = cart.find(c => c.id === id);
    if(!c) return;
    c.qty += delta;
    if(c.qty <= 0) removeFromCart(id); else { renderCartBadge(); renderDrawer(); refreshCheckoutIfOpen(); }
  }
  function refreshCheckoutIfOpen(){
    const cv = document.getElementById('checkoutView');
    if(cv && cv.style.display === 'block'){
      renderOrderSummary();
      renderPayBreakdown();
    }
  }
  function itemOriginalPrice(p){ return p.isUserPost ? (p.price != null ? p.price : p.priceOverride) : p.extra; }
  function itemDiscountAmount(p){
    if(p.isUserPost) return (p.offerPrice != null && p.price != null) ? Math.max(0, p.price - p.offerPrice) : 0;
    return p.discountPct ? Math.round(p.extra * p.discountPct / 100) : 0;
  }
  function itemPrice(p){
    if(p.isUserPost) return p.priceOverride;
    return p.extra - itemDiscountAmount(p);
  }
  function cartSubtotal(){
    return cart.reduce((sum, c) => {
      const p = allProducts.find(p => p.id === c.id) || userPostAsProduct(c.id);
      return sum + (p ? itemPrice(p) * c.qty : 0);
    }, 0);
  }
  function cartOriginalTotal(){
    return cart.reduce((sum, c) => {
      const p = allProducts.find(p => p.id === c.id) || userPostAsProduct(c.id);
      return sum + (p ? itemOriginalPrice(p) * c.qty : 0);
    }, 0);
  }
  function cartDiscountTotal(){
    return cart.reduce((sum, c) => {
      const p = allProducts.find(p => p.id === c.id) || userPostAsProduct(c.id);
      return sum + ((p && !p.isUserPost) ? itemDiscountAmount(p) * c.qty : 0);
    }, 0);
  }
  function cartOfferTotal(){
    return cart.reduce((sum, c) => {
      const p = allProducts.find(p => p.id === c.id) || userPostAsProduct(c.id);
      return sum + ((p && p.isUserPost) ? itemDiscountAmount(p) * c.qty : 0);
    }, 0);
  }
  function cartTotalSavings(){
    return cartDiscountTotal() + cartOfferTotal();
  }
  function userPostAsProduct(id){
    if(typeof id !== 'string') return null;
    const post = userPosts.find(p => 'u'+p.id === id);
    if(!post) return null;
    for(const grp of catalog.filter(g => g.isUserPostGroup)){
      const found = grp.items.find(it => it.id === id);
      if(found) return found;
    }
    return null;
  }
  function renderCartBadge(){
    const count = cart.reduce((s,c) => s + c.qty, 0);
    [document.getElementById('cartBadge'), document.getElementById('ybCartBadge')].forEach(badge => {
      if(!badge) return;
      if(count > 0){ badge.style.display = 'flex'; badge.textContent = count; } else { badge.style.display = 'none'; }
    });
  }
  function cartLinePrice(p){
    const original = itemOriginalPrice(p);
    const discount = itemDiscountAmount(p);
    const final = itemPrice(p);
    if(discount <= 0){
      return { priceHtml: \`<span class="cpl-tag"><span class="cpl-final">৳\${toBn(final)}</span></span>\`, offerHtml: '' };
    }
    const priceHtml = \`<span class="cpl-tag"><span class="cpl-strike">৳\${toBn(original)}</span><span class="cpl-final">৳\${toBn(final)}</span></span>\`;
    let offerHtml;
    if(p.isUserPost){
      const reason = p.offerReason ? \`বিক্রেতার অফার — \${p.offerReason}\` : 'বিক্রেতার বিশেষ অফার';
      offerHtml = \`<div class="cart-item-offer cio-offer">🤝 \${reason} — <b>৳\${toBn(discount)} বাঁচলো</b></div>\`;
    } else {
      const pct = original > 0 ? Math.round(discount / original * 100) : 0;
      offerHtml = \`<div class="cart-item-offer cio-discount">🏷️ \${toBn(pct)}% ডিসকাউন্ট — <b>৳\${toBn(discount)} বাঁচলো</b></div>\`;
    }
    return { priceHtml, offerHtml };
  }
  function renderDrawer(){
    const list = document.getElementById('drawerList');
    list.innerHTML = '';
    if(cart.length === 0){
      list.innerHTML = '<div class="empty-cart">🛒 আপনার কার্ট খালি<br>পণ্য যোগ করুন</div>';
    } else {
      cart.forEach(c => {
        const p = allProducts.find(p => p.id === c.id) || userPostAsProduct(c.id);
        if(!p) return;
        const { priceHtml, offerHtml } = cartLinePrice(p);
        const row = document.createElement('div');
        row.className = 'cart-item';
        row.innerHTML = \`
          <div class="th">\${p.image ? \`<img src="\${p.image}" style="width:100%;height:100%;object-fit:cover;border-radius:10px;">\` : p.icon}</div>
          <div class="info">
            <div class="n cart-item-name" data-a="detail">\${p.name}</div>
            <div class="p">\${priceHtml}</div>
            \${offerHtml}
            <div class="qty-row">
              <button data-a="dec">−</button><span>\${toBn(c.qty)}</span><button data-a="inc">+</button>
            </div>
            <button class="remove-btn" data-a="rm">🗑️ ডিলিট করুন</button>
          </div>
        \`;
        row.querySelector('[data-a="dec"]').addEventListener('click', () => changeQty(c.id, -1));
        row.querySelector('[data-a="inc"]').addEventListener('click', () => changeQty(c.id, 1));
        row.querySelector('[data-a="rm"]').addEventListener('click', () => removeFromCart(c.id));
        row.querySelector('[data-a="detail"]').addEventListener('click', () => { closeDrawer(); openModal(p); });
        list.appendChild(row);
      });
    }
    const originalTotal = cartOriginalTotal();
    const discountTotal = cartDiscountTotal();
    const offerTotal = cartOfferTotal();
    const savings = discountTotal + offerTotal;
    const originalRow = document.getElementById('drawerOriginalRow');
    const discountRow = document.getElementById('drawerDiscountRow');
    const offerRow = document.getElementById('drawerOfferRow');
    originalRow.style.display = savings > 0 ? 'flex' : 'none';
    if(savings > 0) document.getElementById('drawerOriginal').textContent = '৳ ' + toBn(originalTotal);
    discountRow.style.display = discountTotal > 0 ? 'flex' : 'none';
    if(discountTotal > 0) document.getElementById('drawerDiscount').textContent = '− ৳ ' + toBn(discountTotal);
    offerRow.style.display = offerTotal > 0 ? 'flex' : 'none';
    if(offerTotal > 0) document.getElementById('drawerOffer').textContent = '− ৳ ' + toBn(offerTotal);
    document.getElementById('drawerSubtotal').textContent = '৳ ' + toBn(cartSubtotal());
  }

  const cartDrawer = document.getElementById('cartDrawer');
  const drawerOverlay = document.getElementById('drawerOverlay');
  function openDrawer(){ cartDrawer.classList.add('show'); drawerOverlay.classList.add('show'); }
  function closeDrawer(){ cartDrawer.classList.remove('show'); drawerOverlay.classList.remove('show'); }
  document.getElementById('cartBtn').addEventListener('click', openDrawer);
  document.getElementById('ybCartBtn').addEventListener('click', openDrawer);
  document.getElementById('closeDrawer').addEventListener('click', closeDrawer);
  drawerOverlay.addEventListener('click', closeDrawer);

  // ---------- checkout ----------
  const shopView = document.getElementById('shopView');
  const checkoutView = document.getElementById('checkoutView');
  const successView = document.getElementById('successView');

  function goCheckout(){
    if(cart.length === 0){ alert('কার্ট খালি — আগে পণ্য যোগ করুন।'); return; }
    closeDrawer();
    shopView.style.display = 'none';
    checkoutView.style.display = 'block';
    successView.style.display = 'none';
    vendorOverlay.classList.remove('show');
    prefillCheckoutFromProfile();
    // পণ্যের বিস্তারিত পেজে পয়েন্ট ব্যালেন্স ব্যবহার করে যে চূড়ান্ত দাম দেখানো হয়, চেকআউটের বিলও যেন ঠিক সেটাই দেখায় —
    // তাই পয়েন্ট ব্যালেন্স থাকলে এখানে অটোমেটিক্যালি "পয়েন্ট ব্যবহার করুন" টিক দেওয়া থাকবে (চাইলে আনটিক করা যাবে)
    usePointsChk.checked = (CHECKOUT_POINTS_TAKA > 0 && CHECKOUT_POINTS_BALANCE > 0);
    renderOrderSummary();
    renderPayBreakdown();
    window.scrollTo({top:0, behavior:'smooth'});
  }
  function renderOrderSummary(){
    const el = document.getElementById('orderLines');
    el.innerHTML = '';
    if(cart.length === 0){
      el.innerHTML = '<div class="empty-cart" style="padding:20px 0;">🛒 কার্ট খালি</div>';
    }
    cart.forEach(c => {
      const p = allProducts.find(p => p.id === c.id) || userPostAsProduct(c.id);
      if(!p) return;
      const price = itemPrice(p);
      const orig = itemOriginalPrice(p);
      const discPerUnit = Math.max(0, orig - price);
      const discPct = orig > 0 ? Math.round(discPerUnit * 100 / orig) : 0;
      const hasDisc = discPerUnit > 0 && price > 0;
      const line = document.createElement('div');
      line.className = 'co-line co-line-item';
      line.innerHTML = \`
        <div class="co-line-thumb">\${p.image ? \`<img src="\${p.image}" style="width:100%;height:100%;object-fit:cover;border-radius:9px;">\` : (p.icon || '📦')}</div>
        <div class="co-line-info">
          <div class="co-line-name" data-a="detail">\${p.name}</div>
          <div class="co-line-qty">
            <button type="button" data-a="dec">−</button>
            <span>\${toBn(c.qty)}</span>
            <button type="button" data-a="inc">+</button>
          </div>
          \${hasDisc ? \`<div class="co-line-off">🏷️ \${toBn(discPct)}% ছাড় — ৳\${toBn(discPerUnit)} × \${toBn(c.qty)} = ৳\${toBn(discPerUnit * c.qty)} সাশ্রয়</div>\` : ''}
        </div>
        <div class="co-line-right">
          \${hasDisc ? \`<div class="co-line-was">৳\${toBn(orig * c.qty)}</div>\` : ''}
          <div class="co-line-price">\${price === 0 ? 'ফ্রি' : '৳' + toBn(price * c.qty)}</div>
          \${hasDisc ? \`<div class="co-line-save">−৳\${toBn(discPerUnit * c.qty)}</div>\` : ''}
          <button type="button" class="co-line-del" data-a="rm" title="মুছে ফেলুন">🗑️</button>
        </div>
      \`;
      line.querySelector('[data-a="dec"]').addEventListener('click', () => changeQty(c.id, -1));
      line.querySelector('[data-a="inc"]').addEventListener('click', () => changeQty(c.id, 1));
      line.querySelector('[data-a="rm"]').addEventListener('click', () => changeQtyCancelFromCheckout(c.id));
      line.querySelector('[data-a="detail"]').addEventListener('click', () => openModal(p));
      el.appendChild(line);
    });
    renderOrderDiscountBox(el);
    updateOrderTotalDisplay();
  }
  // ছাড়ের বিস্তারিত হিসাব — ছোট, সবুজ, সহজবোধ্য
  function renderOrderDiscountBox(el){
    if(cart.length === 0) return;
    const rows = [];
    let totalSave = 0, originalTotal = 0;
    cart.forEach(c => {
      const p = allProducts.find(p => p.id === c.id) || userPostAsProduct(c.id);
      if(!p) return;
      const price = itemPrice(p);
      const orig = itemOriginalPrice(p);
      const save = Math.max(0, orig - price) * c.qty;
      originalTotal += orig * c.qty;
      if(save > 0 && price > 0){
        totalSave += save;
        const pct = orig > 0 ? Math.round((orig - price) * 100 / orig) : 0;
        rows.push(\`<div class="co-disc-line"><span>🎉 \${p.name} (\${toBn(pct)}% × \${toBn(c.qty)}টি)</span><span>−৳\${toBn(save)}</span></div>\`);
      }
    });
    const sub = cartSubtotal();
    const pointsChk = document.getElementById('usePoints');
    const usePoints = (CHECKOUT_POINTS_TAKA > 0 && CHECKOUT_POINTS_BALANCE > 0) && (pointsChk ? pointsChk.checked : true);
    const pointsTakaUsed = usePoints ? Math.min(CHECKOUT_POINTS_TAKA, sub) : 0;
    const pointsUsedNum = Math.min(CHECKOUT_POINTS_BALANCE, Math.round(pointsTakaUsed * POINT_RATE)) || 0;
    if(totalSave <= 0 && pointsTakaUsed <= 0) return;

    const box = document.createElement('div');
    box.className = 'co-disc-box';
    box.innerHTML = \`
      <div class="co-disc-head">💚 আপনার ছাড় ও সাশ্রয়ের বিস্তারিত</div>
      <div class="co-disc-line muted"><span>🏷️ ছাড় ছাড়া মোট দাম</span><span>৳\${toBn(originalTotal)}</span></div>
      \${rows.join('')}
      \${totalSave > 0 ? \`<div class="co-disc-line muted"><span>= ছাড়ের পর সাবটোটাল</span><span>৳\${toBn(sub)}</span></div>\` : ''}
      \${pointsTakaUsed > 0 ? \`<div class="co-disc-line"><span>🪙 পয়েন্ট ব্যালেন্স থেকে (\${toBn(pointsUsedNum)} পয়েন্ট)</span><span>−৳\${toBn(pointsTakaUsed)}</span></div>\` : ''}
      <div class="co-disc-line total"><span>✅ সব মিলিয়ে সাশ্রয় হলো</span><span>৳\${toBn(totalSave + pointsTakaUsed)}</span></div>
    \`;
    el.appendChild(box);
  }
  // পোস্ট ডিটেইলসে যে চূড়ান্ত বিল দেখানো হয় (সাবটোটাল − পয়েন্ট ব্যালেন্স) — চেকআউটের সামারিতেও ঠিক সেই অঙ্কটাই বসবে
  function postDetailFinalBill(){
    const sub = cartSubtotal();
    const pointsChk = document.getElementById('usePoints');
    const usePoints = (CHECKOUT_POINTS_TAKA > 0 && CHECKOUT_POINTS_BALANCE > 0) && (pointsChk ? pointsChk.checked : true);
    const pointsTakaUsed = usePoints ? Math.min(CHECKOUT_POINTS_TAKA, sub) : 0;
    return Math.max(0, Math.round((sub - pointsTakaUsed) * 100) / 100);
  }
  function updateOrderTotalDisplay(){
    const el = document.getElementById('orderTotal');
    if(el) el.textContent = '৳ ' + toBn(postDetailFinalBill());
  }
  function changeQtyCancelFromCheckout(id){
    removeFromCart(id);
    if(cart.length === 0){
      showToast('🛒 কার্ট খালি হয়ে গেছে — আগে শপে ফিরে পণ্য যোগ করুন।');
    }
  }

  // ---- prefill delivery info from the logged-in user's profile (editable via the edit toggle) ----
  function prefillCheckoutFromProfile(){
    document.getElementById('custName').value = currentUser.name;
    document.getElementById('custPhone').value = currentUser.phone || '';
    presetBdLocationCascade('custDivision','custDistrict','custUpazila','custThana', currentUser.address);
    document.getElementById('custVillage').value = currentUser.address.village;
    document.getElementById('custHouse').value = currentUser.address.house;
    setCheckoutEditable(false);
  }
  setupBdLocationCascade('custDivision','custDistrict','custUpazila','custThana');
  let checkoutEditing = false;
  function setCheckoutEditable(editable){
    checkoutEditing = editable;
    ['custName','custPhone','custVillage','custHouse'].forEach(id => {
      document.getElementById(id).readOnly = !editable;
    });
    ['custDivision','custDistrict','custUpazila','custThana'].forEach(id => {
      document.getElementById(id).disabled = !editable;
    });
    document.getElementById('custEditToggle').textContent = editable ? '✓ সংরক্ষণ করুন' : '✏️ এডিট করুন';
  }
  document.getElementById('custEditToggle').addEventListener('click', () => setCheckoutEditable(!checkoutEditing));

  // ---- gift order toggle ----
  document.getElementById('custIsGift').addEventListener('change', (e) => {
    document.getElementById('custGiftRecipientWrap').style.display = e.target.checked ? 'block' : 'none';
  });

  // ---- courier "অন্যান্য" name field ----
  const custCourier = document.getElementById('custCourier');
  const custCourierOtherWrap = document.getElementById('custCourierOtherWrap');
  custCourier.addEventListener('change', () => {
    custCourierOtherWrap.style.display = custCourier.value === 'অন্যান্য' ? 'block' : 'none';
  });

  // ---- wallet / point payment breakdown + ডেলিভারি (কুরিয়ার) চার্জ ----
  const useWalletChk = document.getElementById('useWallet');
  const usePointsChk = document.getElementById('usePoints');
  function currentCourierCharge(){
    const zone = document.querySelector('input[name="codZone"]:checked');
    return zone ? parseInt(zone.value, 10) : 0;
  }
  function currentDeliveryPayType(){
    const t = document.querySelector('input[name="deliveryPayType"]:checked');
    return t ? t.value : 'cod';
  }
  function renderPayBreakdown(){
    // সবসময় আসল DOM থেকে সরাসরি চেকবক্সের বর্তমান অবস্থা পড়া হয় — কোনো পুরনো/ক্যাশড রেফারেন্সের উপর নির্ভর করা হয় না
    const walletChk = document.getElementById('useWallet');
    const pointsChk = document.getElementById('usePoints');

    const productTotal = cartSubtotal();
    const courierCharge = currentCourierCharge();
    const isAdvance = currentDeliveryPayType() === 'advance';

    document.getElementById('walletAvailTxt').textContent = '(উপলব্ধ ৳' + toBn(addedMoney) + ')';
    document.getElementById('pointsAvailTxt').textContent = '(উপলব্ধ ৳' + toBn(CHECKOUT_POINTS_TAKA) + ' — ' + toBn(CHECKOUT_POINTS_BALANCE) + ' পয়েন্ট)';

    // ব্যালেন্স শূন্য হলেই কেবল অপশনটা বন্ধ/আনটিক করা হবে — নাহলে ইউজার যা টিক দিয়েছে সেটাই বহাল থাকবে
    walletChk.disabled = addedMoney <= 0;
    pointsChk.disabled = CHECKOUT_POINTS_TAKA <= 0;
    if(addedMoney <= 0) walletChk.checked = false;
    // পয়েন্ট ব্যালেন্স না থাকলে (বা খরচ হয়ে শেষ হয়ে গেলে) অপশনটা হাইড করা হয় না — বরং ধূসর/disabled দেখানো হয়, যাতে ইউজার বুঝতে পারে অপশনটা আছে কিন্তু এখন ব্যবহারযোগ্য না
    const pointsRow = document.getElementById('usePointsRow');
    const hasPoints = CHECKOUT_POINTS_TAKA > 0 && CHECKOUT_POINTS_BALANCE > 0;
    if(!hasPoints) pointsChk.checked = false;
    if(pointsRow) pointsRow.classList.toggle('is-disabled', !hasPoints);

    const wantsWallet = walletChk.checked && addedMoney > 0;
    const wantsPoints = pointsChk.checked && hasPoints;

    // ---- পয়েন্ট ব্যালেন্সের ছাড় ইতিমধ্যে উপরে "অর্ডার সামারি"-তে পণ্যের বিল থেকে বাদ দেওয়া হয়ে গেছে (postDetailFinalBill) — তাই এই পেমেন্ট মেথড সেকশনে আর দ্বিতীয়বার আলাদাভাবে পয়েন্ট বিয়োগ করা হয় না। এখানে শুধু পয়েন্ট-ছাড়ের-পরের পণ্যের বিল + ডেলিভারি চার্জ থেকে ওয়ালেট বিয়োগ করা হয় ----
    let pointsTakaUsed = 0, pointsUsed = 0;
    if(wantsPoints){
      pointsTakaUsed = Math.min(CHECKOUT_POINTS_TAKA, productTotal);
      pointsUsed = Math.min(CHECKOUT_POINTS_BALANCE, Math.round(pointsTakaUsed * POINT_RATE)) || 0;
    }
    const productTotalAfterPoints = Math.max(0, Math.round((productTotal - pointsTakaUsed) * 100) / 100);

    // ---- চূড়ান্ত হিসাব: পয়েন্ট-ছাড়ের-পরের পণ্যের বিল + ডেলিভারি (কুরিয়ার) চার্জ যোগ, তারপর সেখান থেকে শুধু ওয়ালেট বিয়োগ ----
    const grossTotal = productTotalAfterPoints + courierCharge;
    let walletUsed = 0;
    let remaining = grossTotal;

    if(wantsWallet){
      walletUsed = Math.min(addedMoney, remaining);
      remaining -= walletUsed;
    }
    const finalPayable = Math.max(0, Math.round(remaining * 100) / 100);
    const finalPayableEl = document.getElementById('orderFinalPayable');
    if(finalPayableEl) finalPayableEl.textContent = '৳ ' + toBn(finalPayable);
    // পয়েন্ট টিক/আনটিক বা কার্ট বদলালে সামারির অঙ্কও সাথে সাথে আপডেট হবে
    updateOrderTotalDisplay();

    const box = document.getElementById('payBreakdown');
    if(wantsWallet || wantsPoints || courierCharge > 0){
      box.classList.add('show');
      box.innerHTML = \`
        <div class="pbd-line"><span style="font-weight:700;">পণ্যের বিল\${wantsPoints ? ' (পয়েন্ট ছাড়ের পর)' : ''}</span><span style="font-weight:700;">৳\${toBn(productTotalAfterPoints)}</span></div>
        \${courierCharge > 0 ? \`<div class="pbd-line"><span>+ ডেলিভারি চার্জ (কুরিয়ার)</span><span>+৳\${toBn(courierCharge)}</span></div>\` : ''}
        \${wantsWallet ? \`<div class="pbd-line"><span>− ওয়ালেট ব্যালেন্স থেকে</span><span>−৳\${toBn(walletUsed)}</span></div>\` : ''}
        <div class="pbd-line final"><span style="font-weight:700;">চূড়ান্ত পরিশোধযোগ্য বিল \${isAdvance ? '(অগ্রিম পরিশোধযোগ্য)' : '(ডেলিভারিতে নগদ পরিশোধযোগ্য)'}</span><span style="font-weight:700;">৳\${toBn(finalPayable)}</span></div>
      \`;
    } else {
      box.classList.remove('show');
      box.innerHTML = '';
    }
    // ক্যাশ অন ডেলিভারি বাছাই করলে পুরো বিলই ডেলিভারির সময় নগদে দেওয়া হবে — আলাদা প্রি-পেমেন্ট মাধ্যম বাছাইয়ের দরকার নেই
    document.getElementById('remainingPayWrap').style.display = (finalPayable > 0 && isAdvance) ? 'block' : 'none';
    return { remaining: finalPayable, walletUsed, pointsTakaUsed, pointsUsed, productTotal, courierCharge, isAdvance };
  }
  document.querySelectorAll('input[name="codZone"]').forEach(r => r.addEventListener('change', renderPayBreakdown));
  document.querySelectorAll('input[name="deliveryPayType"]').forEach(r => r.addEventListener('change', renderPayBreakdown));
  // 'change' এর পাশাপাশি 'click' ও বসানো হলো — যাতে চেকবক্স টিক দেওয়ার সাথে সাথেই, কোনো বিলম্ব বা মিস ছাড়াই হিসাব রিফ্রেশ হয়
  ['change','click'].forEach(evt => {
    useWalletChk.addEventListener(evt, () => setTimeout(renderPayBreakdown, 0));
    usePointsChk.addEventListener(evt, () => setTimeout(() => { renderPayBreakdown(); renderOrderSummary(); }, 0));
  });

  document.getElementById('checkoutBtn').addEventListener('click', goCheckout);
  document.getElementById('backToShop').addEventListener('click', () => {
    checkoutView.style.display = 'none';
    shopView.style.display = 'block';
  });
  document.getElementById('placeOrderBtn').addEventListener('click', () => {
    if(cart.length === 0){ alert('আপনার কার্ট খালি — অর্ডার করার আগে অন্তত একটি পণ্য যোগ করুন।'); return; }
    const name = document.getElementById('custName').value.trim();
    const phone = document.getElementById('custPhone').value.trim();
    const district = document.getElementById('custDistrict').value.trim();
    const upazila = document.getElementById('custUpazila').value.trim();
    const thana = document.getElementById('custThana').value.trim();
    const village = document.getElementById('custVillage').value.trim();
    const house = document.getElementById('custHouse').value.trim();
    if(!name || !phone){ alert('নাম ও ফোন নম্বর দিন।'); return; }
    if(!district || !upazila || !thana || !village || !house){ alert('ঠিকানার সবগুলো ঘর পূরণ করুন।'); return; }
    if(custCourier.value === 'অন্যান্য' && !document.getElementById('custCourierOther').value.trim()){
      alert('কুরিয়ার সার্ভিসের নাম লিখুন।'); return;
    }
    const breakdown = renderPayBreakdown();
    if(breakdown.remaining > 0 && breakdown.isAdvance){
      const paySelected = document.querySelector('input[name="pay"]:checked');
      if(!paySelected){ alert('বাকি টাকা পরিশোধের মাধ্যম বেছে নিন।'); return; }
    }
    if(!document.getElementById('agreeTerms').checked){
      alert('"আমি সব জেনে বুঝে পেমেন্ট করছি" — এই ঘরে টিক দিয়ে তারপর অর্ডার নিশ্চিত করুন।');
      return;
    }
    // ওয়ালেট ও পয়েন্ট — যতটুকু আসলে ব্যবহার হয়েছে ঠিক ততটুকুই দুই ব্যালেন্স থেকে কাটা হবে
    if(breakdown.walletUsed > 0){ addedMoney -= breakdown.walletUsed; }
    if(breakdown.pointsUsed > 0){ spendPoints(breakdown.pointsUsed); }
    renderBalance();
    renderPointsWidget();
    renderCatalog();
    checkoutView.style.display = 'none';
    successView.style.display = 'block';

    // ---- Digital Deal Receipt: one receipt per unique seller in the cart ----
    const cartLineItems = cart.map(c => (allProducts.find(p => p.id === c.id) || userPostAsProduct(c.id))).filter(Boolean);
    const bySeller = new Map();
    cartLineItems.forEach(p => {
      const seller = p.seller || officialSeller;
      const key = seller.id;
      if(!bySeller.has(key)) bySeller.set(key, { seller, items: [], total: 0 });
      const entry = bySeller.get(key);
      const price = itemPrice(p);
      entry.items.push({ id: p.id, name: p.name });
      entry.total += price;
    });
    let lastReceipt = null;
    const isGiftOrder = document.getElementById('custIsGift').checked;
    const giftRecipient = document.getElementById('custGiftRecipient').value.trim();
    const grossTotal = breakdown.productTotal + breakdown.courierCharge;
    bySeller.forEach(({ seller, items, total }) => {
      lastReceipt = generateDealReceipt({
        sellerName: seller.name, buyerName: name, productName: items.map(i => i.name).join(', '),
        price: total, contact: phone, status: 'সম্পন্ন',
      });
      // ---- push into order history for the buyer dashboard (share of wallet/points/due proportional to this seller's total) ----
      const share = grossTotal > 0 ? total / grossTotal : 0;
      const walletShare = Math.round(breakdown.walletUsed * share);
      const pointsShare = Math.round(breakdown.pointsTakaUsed * share);
      const dueShare = Math.round(breakdown.remaining * share);
      myOrders.unshift({
        id: 'ORD-' + (orderIdCounter++),
        date: new Date().toLocaleDateString('bn-BD'),
        timestamp: Date.now(),
        seller, items, total,
        payType: breakdown.isAdvance ? 'advance' : 'cod',
        paidNow: breakdown.isAdvance ? (walletShare + pointsShare + dueShare) : (walletShare + pointsShare),
        dueOnDelivery: breakdown.isAdvance ? 0 : dueShare,
        status: 'প্রসেসিং হচ্ছে',
        isGift: isGiftOrder, giftRecipient: isGiftOrder ? (giftRecipient || '—') : null,
        address: { district, upazila, thana, village, house },
        courier: (custCourier.value === 'অন্যান্য') ? document.getElementById('custCourierOther').value.trim() : custCourier.value,
      });
    });

    cart = [];
    renderCartBadge();
    renderDrawer();
  });
  document.getElementById('continueShoppingBtn').addEventListener('click', () => {
    successView.style.display = 'none';
    shopView.style.display = 'block';
    useWalletChk.checked = false;
    usePointsChk.checked = false;
    const defaultZone = document.querySelector('input[name="codZone"][value="80"]');
    if(defaultZone) defaultZone.checked = true;
    const defaultPayType = document.querySelector('input[name="deliveryPayType"][value="cod"]');
    if(defaultPayType) defaultPayType.checked = true;
    custCourierOtherWrap.style.display = 'none';
    document.getElementById('agreeTerms').checked = false;
    document.getElementById('custIsGift').checked = false;
    document.getElementById('custGiftRecipient').value = '';
    document.getElementById('custGiftRecipientWrap').style.display = 'none';
    setCheckoutEditable(false);
  });

  // ---- শর্তাবলী লিংক — ক্লিক করলে সংক্ষিপ্ত শর্তাবলী দেখানো হবে ----
  document.getElementById('viewTermsLink').addEventListener('click', (e) => {
    e.preventDefault();
    alert(
      'পেমেন্ট শর্তাবলী:\\n\\n' +
      '১. অর্ডার নিশ্চিত করার পর পণ্যের দাম, ডেলিভারি চার্জ এবং ব্যবহৃত ওয়ালেট/পয়েন্ট ব্যালেন্স চূড়ান্ত হিসেবে গণ্য হবে।\\n' +
      '২. ওয়ালেট বা পয়েন্ট ব্যালেন্স একবার খরচ হয়ে গেলে তা ফেরত দেওয়া হয় না।\\n' +
      '৩. অগ্রিম পরিশোধ করা হলে, অর্ডার বাতিল হলে ফেরত নীতি অনুযায়ী প্রযোজ্য হবে।\\n' +
      '৪. দেওয়া ঠিকানা ও ফোন নম্বর সঠিক আছে কিনা তা নিশ্চিত হয়ে অর্ডার করুন।'
    );
  });

  // ---------- add money modal ----------
  const addMoneyOverlay = document.getElementById('addMoneyOverlay');
  const amForm = document.getElementById('amForm');
  const amProcessing = document.getElementById('amProcessing');
  const amSuccess = document.getElementById('amSuccess');
  const amAmount = document.getElementById('amAmount');
  const amMobileFields = document.getElementById('amMobileFields');
  const amCardFields = document.getElementById('amCardFields');
  let selectedMethod = 'bkash';

  function resetAddMoneyModal(){
    amForm.style.display = 'block';
    amProcessing.classList.remove('show');
    amSuccess.classList.remove('show');
    document.querySelectorAll('.am-quick button').forEach(b => b.classList.remove('active'));
  }

  function openAddMoney(presetAmount){
    resetAddMoneyModal();
    amAmount.value = presetAmount || '';
    addMoneyOverlay.classList.add('show');
  }
  function closeAddMoney(){ addMoneyOverlay.classList.remove('show'); }
  document.getElementById('closeAddMoney').addEventListener('click', closeAddMoney);
  addMoneyOverlay.addEventListener('click', (e) => { if(e.target === addMoneyOverlay) closeAddMoney(); });

  // payment method tabs
  document.querySelectorAll('.pay-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.pay-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      selectedMethod = tab.dataset.method;
      if(selectedMethod === 'card'){
        amMobileFields.classList.remove('show');
        amCardFields.classList.add('show');
      } else {
        amCardFields.classList.remove('show');
        amMobileFields.classList.add('show');
      }
    });
  });

  // quick amount chips inside modal
  const amQuick = document.getElementById('amQuick');
  [50, 100, 200, 500, 1000].forEach(amt => {
    const b = document.createElement('button');
    b.textContent = '৳' + toBn(amt);
    b.addEventListener('click', () => {
      amAmount.value = amt;
      document.querySelectorAll('.am-quick button').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
    });
    amQuick.appendChild(b);
  });

  document.getElementById('amSubmit').addEventListener('click', () => {
    const amt = parseInt(amAmount.value, 10);
    if(!amt || amt < 10){ alert('সঠিক পরিমাণ লিখুন (সর্বনিম্ন ৳১০)।'); return; }
    if(selectedMethod !== 'card'){
      const phone = document.getElementById('amPhone').value.trim();
      if(!phone){ alert('মোবাইল নম্বর দিন।'); return; }
    } else {
      const cardNum = document.getElementById('amCardNum').value.trim();
      if(!cardNum){ alert('কার্ড নম্বর দিন।'); return; }
    }
    amForm.style.display = 'none';
    amProcessing.classList.add('show');
    setTimeout(() => {
      amProcessing.classList.remove('show');
      addedMoney += amt;
      renderBalance();
      document.getElementById('amSuccessText').textContent = '৳ ' + toBn(amt);
      amSuccess.classList.add('show');
    }, 1200);
  });
  document.getElementById('amDone').addEventListener('click', closeAddMoney);

  // ---------- featured posts — single-row bento strip, layout + posts both randomized on every load ----------
  function totalPriceLabel(extra){
    return extra === 0 ? 'ফ্রি — শুধু পয়েন্টে' : '৳ ' + toBn(baseTaka + extra) + ' টাকায়';
  }
  function shuffled(arr){
    const a = arr.slice();
    for(let i = a.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  // a generated full-bleed "photo" tile for a post (no external images needed, and never breaks/404s)
  const tileTones = [['#FFD98A','#F2B341'], ['#F0AE5C','#D9762E'], ['#D9C4AC','#B99C79'], ['#7A4E1D','#4A2E0F'], ['#E8C15A','#B9862B']];
  function productTileImg(item, idx){
    const [c1, c2] = tileTones[idx % tileTones.length];
    const svg = \`<svg xmlns="http://www.w3.org/2000/svg" width="360" height="360">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="\${c1}"/><stop offset="1" stop-color="\${c2}"/>
      </linearGradient></defs>
      <rect width="360" height="360" fill="url(#g)"/>
      <text x="50%" y="46%" font-size="168" text-anchor="middle" dominant-baseline="middle">\${item.icon}</text>
    </svg>\`;
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }
  // column layout is regenerated on every load: 'single' = one full-height post, 'split' = two stacked posts.
  // this keeps the one-row shape from the reference but varies which slots are big/small/split each time.
  function generateStripLayout(targetPosts){
    const layout = [];
    let posts = 0;
    while(posts < targetPosts){
      const isSplit = Math.random() < 0.55;
      const wide = !isSplit && Math.random() < 0.5;
      const flex = isSplit ? (1.0 + Math.random() * 0.5) : (wide ? (1.5 + Math.random() * 0.4) : (1.0 + Math.random() * 0.3));
      layout.push({ type: isSplit ? 'split' : 'single', flex: Number(flex.toFixed(2)), wide });
      posts += isSplit ? 2 : 1;
    }
    return layout;
  }
  const stripLayout = generateStripLayout(11);
  const postsNeeded = stripLayout.reduce((n, col) => n + (col.type === 'split' ? 2 : 1), 0);
  const featuredProducts = shuffled(allProducts).slice(0, postsNeeded);
  const bentoGrid = document.getElementById('bentoGrid');
  let fi = 0;
  stripLayout.forEach(col => {
    const colEl = document.createElement('div');
    colEl.className = 'bento-col' + (col.wide ? ' wide' : '');
    colEl.style.flex = col.flex;
    const count = col.type === 'split' ? 2 : 1;
    for(let k = 0; k < count; k++){
      const item = featuredProducts[fi];
      if(!item){ fi++; continue; }
      const isFree = item.extra === 0;
      const cell = document.createElement('div');
      cell.className = 'bento-cell';
      cell.innerHTML = \`
        <img class="bc-img" src="\${productTileImg(item, fi)}" alt="\${item.name}">
        <div class="bc-scrim"></div>
        \${isFree ? '<span class="bc-badge">ফ্রি</span>' : ''}
        <div class="bc-body">
          <div class="bc-name">\${item.name}</div>
          <div class="bc-price">\${col.type === 'split' ? totalPriceLabel(item.extra) : simplePriceLabel(item.extra)}</div>
        </div>
      \`;
      cell.addEventListener('click', () => openModal(item));
      colEl.appendChild(cell);
      fi++;
    }
    bentoGrid.appendChild(colEl);
  });

  // ================= POST AD SYSTEM =================
  const postAdOverlay = document.getElementById('postAdOverlay');
  document.getElementById('postAdBtn').addEventListener('click', () => { openPostAd(); });
  document.getElementById('closePostAd').addEventListener('click', () => postAdOverlay.classList.remove('show'));
  postAdOverlay.addEventListener('click', (e) => { if(e.target === postAdOverlay) postAdOverlay.classList.remove('show'); });

  function openPostAd(){
    postAdOverlay.classList.add('show');
    switchPostTab('new');
    renderRunningPosts();
    renderExpiredPosts();
  }

  document.querySelectorAll('.post-tab').forEach(tab => {
    tab.addEventListener('click', () => switchPostTab(tab.dataset.tab));
  });
  function switchPostTab(name){
    document.querySelectorAll('.post-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === name));
    document.getElementById('tabNew').classList.toggle('active', name === 'new');
    document.getElementById('tabRunning').classList.toggle('active', name === 'running');
    document.getElementById('tabOffers').classList.toggle('active', name === 'offers');
    document.getElementById('tabExpired').classList.toggle('active', name === 'expired');
    document.getElementById('tabViewers').classList.toggle('active', name === 'viewers');
    document.getElementById('tabAdminReview').classList.toggle('active', name === 'admin');
    document.getElementById('tabDash').classList.toggle('active', name === 'dash');
    if(name === 'running') renderRunningPosts();
    if(name === 'offers') renderOffersList();
    if(name === 'expired') renderExpiredPosts();
    if(name === 'viewers') renderViewersTab();
    if(name === 'admin') renderAdminReviewList();
    if(name === 'dash') renderSellerDashboard();
  }

  // ---- toast ----
  let toastTimer = null;
  function showToast(msg){
    const t = document.getElementById('toastNote');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
  }

  // ---- image upload (4 slots) ----
  const MAX_IMAGES = 4;
  let pfImages = [null, null, null, null];
  const imgUploadGrid = document.getElementById('imgUploadGrid');
  function renderImgSlots(){
    imgUploadGrid.innerHTML = '';
    for(let i = 0; i < MAX_IMAGES; i++){
      const slot = document.createElement('div');
      slot.className = 'img-slot';
      if(pfImages[i]){
        slot.innerHTML = \`<img src="\${pfImages[i]}"><button class="rm-img" data-i="\${i}">✕</button>\`;
        slot.querySelector('.rm-img').addEventListener('click', (e) => { e.stopPropagation(); pfImages[i] = null; renderImgSlots(); });
      } else {
        slot.innerHTML = \`<span class="plus">＋</span><span>ছবি \${toBn(i+1)} যোগ করুন</span>\`;
        slot.addEventListener('click', () => pickImage(i));
      }
      imgUploadGrid.appendChild(slot);
    }
  }
  function pickImage(i){
    const input = document.createElement('input');
    input.type = 'file'; input.accept = 'image/*';
    input.addEventListener('change', () => {
      const file = input.files[0];
      if(!file) return;
      const reader = new FileReader();
      reader.onload = () => { pfImages[i] = reader.result; renderImgSlots(); };
      reader.readAsDataURL(file);
    });
    input.click();
  }
  renderImgSlots();

  // ---- condition / quality chip select ----
  let pfCondition = null, pfQuality = null;
  document.querySelectorAll('#pfCondition .chip-opt').forEach(el => {
    el.addEventListener('click', () => {
      document.querySelectorAll('#pfCondition .chip-opt').forEach(x => x.classList.remove('sel'));
      el.classList.add('sel'); pfCondition = el.dataset.val;
    });
  });
  document.querySelectorAll('#pfQuality .chip-opt').forEach(el => {
    el.addEventListener('click', () => {
      document.querySelectorAll('#pfQuality .chip-opt').forEach(x => x.classList.remove('sel'));
      el.classList.add('sel'); pfQuality = el.dataset.val;
    });
  });

  // ---- পোস্ট টাইটেল (সর্বোচ্চ ১০০ শব্দ) ও বিস্তারিত বিবরণ (সর্বোচ্চ ১০০০ শব্দ) — লিমিট ছাড়ালে অতিরিক্ত শব্দ বাদ যাবে ----
  function enforceWordLimit(fieldEl, counterEl, maxWords){
    function update(){
      const raw = fieldEl.value;
      const words = raw.trim() === '' ? [] : raw.trim().split(/\s+/);
      if(words.length > maxWords){
        fieldEl.value = words.slice(0, maxWords).join(' ') + (/\s\$/.test(raw) ? ' ' : '');
        counterEl.textContent = toBn(maxWords) + ' / ' + toBn(maxWords) + ' শব্দ (সর্বোচ্চ সীমা)';
        counterEl.style.color = 'var(--red)';
      } else {
        counterEl.textContent = toBn(words.length) + ' / ' + toBn(maxWords) + ' শব্দ';
        counterEl.style.color = 'var(--muted)';
      }
    }
    fieldEl.addEventListener('input', update);
    return update;
  }
  const pfTitleField = document.getElementById('pfTitle');
  const pfDetailsField = document.getElementById('pfDetails');
  const updatePfTitleCount = enforceWordLimit(pfTitleField, document.getElementById('pfTitleCount'), 100);
  const updatePfDetailsCount = enforceWordLimit(pfDetailsField, document.getElementById('pfDetailsCount'), 1000);

  // ---- category-specific dynamic fields ----
  const colorOptions = [
    {name:'কালো', hex:'#20201d'}, {name:'সাদা', hex:'#ffffff'}, {name:'লাল', hex:'#c0392b'},
    {name:'নীল', hex:'#2b5fc0'}, {name:'সবুজ', hex:'#2e7d4f'}, {name:'হলুদ', hex:'#e6c020'},
    {name:'গোলাপি', hex:'#e07bb0'}, {name:'ধূসর', hex:'#8a8a85'}, {name:'বাদামী', hex:'#7a4e1d'}, {name:'বেগুনি', hex:'#7a3fa0'},
  ];
  let pfSelectedColor = null;
  let pfCategory = null;
  let pfDynValues = {};

  const genericFields = [
    {id:'gName', label:'পণ্যের নাম', type:'text'},
    {id:'gType', label:'কী ধরনের পণ্য (Type)', type:'text'},
    {id:'gCountry', label:'কোন দেশের তৈরি', type:'text'},
    {id:'gUsers', label:'কারা ব্যবহার করতে পারবে', type:'text'},
    {id:'gStock', label:'স্টক পরিমাণ', type:'text'},
    {id:'gSize', label:'সাইজ (থাকলে)', type:'text'},
    {id:'gPurpose', label:'কী উদ্দেশ্যে ব্যবহার হবে', type:'text'},
    {id:'gExtra', label:'অন্যান্য তথ্য (ঐচ্ছিক)', type:'textarea'},
  ];

  let pfIsCombo = false;
  let pfComboItems = [];
  let comboItemIdCounter = 1;
  const comboCatLabels = {dress:'পোশাক / ড্রেস', shoes:'জুতা', watch:'ঘড়ি', book:'বই', stationery:'স্টেশনারি', bag:'ব্যাগ', electronics:'ইলেকট্রনিক্স / গ্যাজেট', cosmetics:'কসমেটিক্স', ornaments:'অলংকার', mobile:'মোবাইল ও ট্যাবলেট', computer:'কম্পিউটার ও ল্যাপটপ', camera:'ক্যামেরা ও গ্যাজেট', appliance:'হোম অ্যাপ্লায়েন্স', toys_baby:'খেলনা ও বেবি প্রোডাক্ট', sports:'স্পোর্টস ও ফিটনেস', groceries:'মুদি ও খাদ্যপণ্য', musical:'বাদ্যযন্ত্র', health:'স্বাস্থ্য ও ব্যক্তিগত পরিচর্যা', gaming:'গেমিং প্রোডাক্ট', others:'অন্যান্য'};

  // setupBdLocationCascade('pfDivision','pfDistrict','pfUpazila','pfThana');
  setupBdLocationCascade('bdProfileDivision','bdProfileDistrict','bdProfileUpazila','bdProfileThana');

  document.querySelectorAll('.cat-select-item').forEach(el => {
    el.addEventListener('click', () => {
      document.querySelectorAll('.cat-select-item').forEach(x => x.classList.remove('sel'));
      el.classList.add('sel');
      pfCategory = el.dataset.cat;
      pfDynValues = {};
      pfSelectedColor = null;
      if(pfCategory === 'combo'){
        pfIsCombo = true;
        pfComboItems = [{ id: comboItemIdCounter++, name:'', category:'', quantity:'', usage:'', details:'' }];
      } else {
        pfIsCombo = false;
      }
      renderDynFields();
    });
  });

  function renderDynFields(){
    const wrap = document.getElementById('pfDynamicFields');
    wrap.innerHTML = '';
    if(!pfCategory) return;

    const label = document.createElement('div');
    label.className = 'pf-section-label';
    label.textContent = pfIsCombo ? 'কম্বো পণ্যের তালিকা' : 'অতিরিক্ত তথ্য';
    wrap.appendChild(label);

    if(pfIsCombo){
      renderComboBuilder(wrap);
    } else if(pfCategory === 'shoes'){
      wrap.appendChild(buildDynField({id:'shBrand', label:'ব্র্যান্ড নাম', type:'text'}));

      const sizeWrap = document.createElement('div');
      sizeWrap.className = 'field';
      sizeWrap.innerHTML = '<label>সাইজ</label>';
      const row = document.createElement('div'); row.className = 'chip-row';
      ['৩৬','৩৭','৩৮','৩৯','৪০','৪১','৪২','৪৩','৪৪'].forEach(s => {
        const c = document.createElement('div'); c.className = 'chip-opt'; c.textContent = s;
        c.addEventListener('click', () => { row.querySelectorAll('.chip-opt').forEach(x=>x.classList.remove('sel')); c.classList.add('sel'); pfDynValues.shSize = s; });
        row.appendChild(c);
      });
      sizeWrap.appendChild(row);
      wrap.appendChild(sizeWrap);

      const colorWrap = document.createElement('div');
      colorWrap.className = 'field';
      colorWrap.innerHTML = '<label>রং বাছাই করুন</label>';
      const crow = document.createElement('div'); crow.className = 'color-swatch-row';
      colorOptions.forEach(c => {
        const sw = document.createElement('div');
        sw.className = 'color-swatch'; sw.style.background = c.hex; sw.title = c.name;
        sw.addEventListener('click', () => {
          crow.querySelectorAll('.color-swatch').forEach(x => x.classList.remove('sel'));
          sw.classList.add('sel'); pfSelectedColor = c.name;
        });
        crow.appendChild(sw);
      });
      colorWrap.appendChild(crow);
      wrap.appendChild(colorWrap);

      const grid = document.createElement('div'); grid.className = 'dyn-fields';
      grid.appendChild(buildDynField({id:'shGender', label:'কাদের জন্য (Gender)', type:'text'}));
      grid.appendChild(buildDynField({id:'shAge', label:'বয়স উপযোগী (Age)', type:'text'}));
      wrap.appendChild(grid);
      wrap.appendChild(buildDynField({id:'shLogo', label:'ব্র্যান্ড লোগো (ঐচ্ছিক, ছবি)', type:'file'}));

    } else if(pfCategory === 'stationery'){
      const fields = [
        {id:'stName', label:'পণ্যের নাম', type:'text'},
        {id:'stQuantity', label:'পরিমাণ (Quantity)', type:'text'},
        {id:'stStock', label:'স্টক', type:'text'},
        {id:'stBrand', label:'ব্র্যান্ড (থাকলে)', type:'text'},
        {id:'stExtra', label:'অন্যান্য তথ্য (ঐচ্ছিক)', type:'textarea'},
      ];
      const grid = document.createElement('div'); grid.className = 'dyn-fields';
      fields.forEach(f => { if(f.type === 'textarea'){ wrap.appendChild(buildDynField(f)); } else grid.appendChild(buildDynField(f)); });
      wrap.appendChild(grid);

    } else if(pfCategory === 'bag'){
      const fields = [
        {id:'bgName', label:'পণ্যের নাম', type:'text'},
        {id:'bgQuantity', label:'পরিমাণ (Quantity)', type:'text'},
        {id:'bgStock', label:'স্টক', type:'text'},
        {id:'bgSize', label:'সাইজ / ধারণক্ষমতা', type:'text'},
        {id:'bgExtra', label:'অন্যান্য তথ্য (ঐচ্ছিক)', type:'textarea'},
      ];
      const grid = document.createElement('div'); grid.className = 'dyn-fields';
      fields.forEach(f => { if(f.type === 'textarea'){ wrap.appendChild(buildDynField(f)); } else grid.appendChild(buildDynField(f)); });
      wrap.appendChild(grid);

    } else if(pfCategory === 'dress'){
      wrap.appendChild(buildDynField({id:'dBrand', label:'ব্র্যান্ড নাম', type:'text'}));

      const sizeWrap = document.createElement('div');
      sizeWrap.className = 'field';
      sizeWrap.innerHTML = '<label>সাইজ</label>';
      const row = document.createElement('div'); row.className = 'chip-row';
      ['S','M','XL','XXL'].forEach(s => {
        const c = document.createElement('div'); c.className = 'chip-opt'; c.textContent = s;
        c.addEventListener('click', () => { row.querySelectorAll('.chip-opt').forEach(x=>x.classList.remove('sel')); c.classList.add('sel'); pfDynValues.dSize = s; });
        row.appendChild(c);
      });
      sizeWrap.appendChild(row);
      wrap.appendChild(sizeWrap);

      const colorWrap = document.createElement('div');
      colorWrap.className = 'field';
      colorWrap.innerHTML = '<label>রং বাছাই করুন</label>';
      const crow = document.createElement('div'); crow.className = 'color-swatch-row';
      colorOptions.forEach(c => {
        const sw = document.createElement('div');
        sw.className = 'color-swatch'; sw.style.background = c.hex; sw.title = c.name;
        sw.addEventListener('click', () => {
          crow.querySelectorAll('.color-swatch').forEach(x => x.classList.remove('sel'));
          sw.classList.add('sel'); pfSelectedColor = c.name;
        });
        crow.appendChild(sw);
      });
      colorWrap.appendChild(crow);
      wrap.appendChild(colorWrap);

      wrap.appendChild(buildDynField({id:'dBrandLogo', label:'ব্র্যান্ড লোগো (ঐচ্ছিক, ছবি)', type:'file'}));

    } else if(pfCategory === 'book'){
      const fields = [
        {id:'bkName', label:'বইয়ের নাম', type:'text'},
        {id:'bkWriter', label:'লেখকের নাম', type:'text'},
        {id:'bkPublisher', label:'প্রকাশনী', type:'text'},
        {id:'bkYear', label:'প্রকাশ সাল', type:'text'},
        {id:'bkAudience', label:'কাদের জন্য এই বই', type:'text'},
        {id:'bkClass', label:'ক্লাস / শ্রেণি', type:'text'},
        {id:'bkSubject', label:'বিষয় (Subject)', type:'text'},
        {id:'bkStock', label:'স্টক', type:'text'},
        {id:'bkSize', label:'সাইজ (থাকলে)', type:'text'},
        {id:'bkPurpose', label:'কী উদ্দেশ্যে ব্যবহার', type:'text'},
        {id:'bkExtra', label:'অন্যান্য তথ্য (ঐচ্ছিক)', type:'textarea'},
      ];
      const grid = document.createElement('div'); grid.className = 'dyn-fields';
      fields.forEach(f => { if(f.type === 'textarea'){ wrap.appendChild(buildDynField(f)); } else grid.appendChild(buildDynField(f)); });
      wrap.appendChild(grid);

    } else if(pfCategory === 'mobile'){
      const grid = document.createElement('div'); grid.className = 'dyn-fields';
      [
        {id:'moBrand', label:'ব্র্যান্ড নাম', type:'text'},
        {id:'moModel', label:'মডেল নাম / নম্বর', type:'text'},
        {id:'moStorage', label:'RAM / স্টোরেজ (যেমন: ৮GB/128GB)', type:'text'},
        {id:'moCondition', label:'কন্ডিশন', type:'select', options:['নতুন','ব্যবহৃত - ভালো','ব্যবহৃত - মাঝারি']},
        {id:'moBattery', label:'ব্যাটারি হেলথ (থাকলে)', type:'text'},
        {id:'moWarranty', label:'ওয়ারেন্টি আছে কিনা', type:'select', options:['আছে','নেই']},
      ].forEach(f => grid.appendChild(buildDynField(f)));
      wrap.appendChild(grid);
      wrap.appendChild(buildDynField({id:'moIncludes', label:'সাথে কী কী থাকবে (বক্স, চার্জার ইত্যাদি)', type:'textarea'}));

    } else if(pfCategory === 'computer'){
      const grid = document.createElement('div'); grid.className = 'dyn-fields';
      [
        {id:'coBrand', label:'ব্র্যান্ড নাম', type:'text'},
        {id:'coModel', label:'মডেল নাম / নম্বর', type:'text'},
        {id:'coProcessor', label:'প্রসেসর (Processor)', type:'text'},
        {id:'coRam', label:'RAM', type:'text'},
        {id:'coStorage', label:'স্টোরেজ (SSD/HDD)', type:'text'},
        {id:'coCondition', label:'কন্ডিশন', type:'select', options:['নতুন','ব্যবহৃত - ভালো','ব্যবহৃত - মাঝারি']},
      ].forEach(f => grid.appendChild(buildDynField(f)));
      wrap.appendChild(grid);
      wrap.appendChild(buildDynField({id:'coIncludes', label:'সাথে কী কী থাকবে (চার্জার, ব্যাগ ইত্যাদি)', type:'textarea'}));

    } else if(pfCategory === 'camera'){
      const grid = document.createElement('div'); grid.className = 'dyn-fields';
      [
        {id:'caBrand', label:'ব্র্যান্ড নাম', type:'text'},
        {id:'caModel', label:'মডেল নাম / নম্বর', type:'text'},
        {id:'caResolution', label:'রেজোলিউশন / মেগাপিক্সেল', type:'text'},
        {id:'caCondition', label:'কন্ডিশন', type:'select', options:['নতুন','ব্যবহৃত - ভালো','ব্যবহৃত - মাঝারি']},
      ].forEach(f => grid.appendChild(buildDynField(f)));
      wrap.appendChild(grid);
      wrap.appendChild(buildDynField({id:'caIncludes', label:'লেন্স / এক্সেসরিজ (থাকলে)', type:'textarea'}));

    } else if(pfCategory === 'appliance'){
      const grid = document.createElement('div'); grid.className = 'dyn-fields';
      [
        {id:'apBrand', label:'ব্র্যান্ড নাম', type:'text'},
        {id:'apModel', label:'মডেল নাম / নম্বর', type:'text'},
        {id:'apCapacity', label:'ক্যাপাসিটি / পাওয়ার', type:'text'},
        {id:'apWarranty', label:'ওয়ারেন্টি আছে কিনা', type:'select', options:['আছে','নেই']},
        {id:'apCondition', label:'কন্ডিশন', type:'select', options:['নতুন','ব্যবহৃত - ভালো','ব্যবহৃত - মাঝারি']},
      ].forEach(f => grid.appendChild(buildDynField(f)));
      wrap.appendChild(grid);

    } else if(pfCategory === 'electronics' || pfCategory === 'gaming'){
      const grid = document.createElement('div'); grid.className = 'dyn-fields';
      [
        {id:'elBrand', label:'ব্র্যান্ড নাম', type:'text'},
        {id:'elType', label: pfCategory === 'gaming' ? 'প্ল্যাটফর্ম / গেম টাইটেল' : 'কী ধরনের পণ্য (Type)', type:'text'},
        {id:'elWarranty', label:'ওয়ারেন্টি আছে কিনা', type:'select', options:['আছে','নেই']},
        {id:'elCondition', label:'কন্ডিশন', type:'select', options:['নতুন','ব্যবহৃত - ভালো','ব্যবহৃত - মাঝারি']},
      ].forEach(f => grid.appendChild(buildDynField(f)));
      wrap.appendChild(grid);
      wrap.appendChild(buildDynField({id:'elIncludes', label:'সাথে কী কী থাকবে (এক্সেসরিজ ইত্যাদি)', type:'textarea'}));

    } else if(pfCategory === 'cosmetics'){
      const grid = document.createElement('div'); grid.className = 'dyn-fields';
      [
        {id:'csBrand', label:'ব্র্যান্ড নাম', type:'text'},
        {id:'csType', label:'ধরন', type:'select', options:['স্কিন কেয়ার','হেয়ার কেয়ার','মেকআপ','পারফিউম','অন্যান্য']},
        {id:'csVolume', label:'ভলিউম / পরিমাণ', type:'text'},
        {id:'csExpiry', label:'মেয়াদ উত্তীর্ণের তারিখ', type:'date'},
      ].forEach(f => grid.appendChild(buildDynField(f)));
      wrap.appendChild(grid);

    } else if(pfCategory === 'ornaments'){
      const grid = document.createElement('div'); grid.className = 'dyn-fields';
      [
        {id:'orType', label:'ধরন', type:'select', options:['স্বর্ণ','রূপা','ডায়মন্ড','আর্টিফিশিয়াল']},
        {id:'orWeight', label:'ওজন', type:'text'},
        {id:'orCert', label:'হলমার্ক / সার্টিফিকেট আছে কিনা', type:'select', options:['আছে','নেই']},
        {id:'orDesign', label:'ডিজাইন / স্টাইল', type:'text'},
      ].forEach(f => grid.appendChild(buildDynField(f)));
      wrap.appendChild(grid);

    } else if(pfCategory === 'toys_baby'){
      const grid = document.createElement('div'); grid.className = 'dyn-fields';
      [
        {id:'tbName', label:'পণ্যের নাম', type:'text'},
        {id:'tbBrand', label:'ব্র্যান্ড (থাকলে)', type:'text'},
        {id:'tbAge', label:'বয়স উপযোগী', type:'text'},
        {id:'tbMaterial', label:'ম্যাটেরিয়াল', type:'text'},
        {id:'tbBattery', label:'ব্যাটারি লাগবে কিনা', type:'select', options:['লাগবে','লাগবে না']},
      ].forEach(f => grid.appendChild(buildDynField(f)));
      wrap.appendChild(grid);

    } else if(pfCategory === 'sports'){
      const grid = document.createElement('div'); grid.className = 'dyn-fields';
      [
        {id:'spName', label:'পণ্যের নাম', type:'text'},
        {id:'spActivity', label:'কোন খেলা / এক্টিভিটির জন্য', type:'text'},
        {id:'spBrand', label:'ব্র্যান্ড (থাকলে)', type:'text'},
        {id:'spSize', label:'সাইজ (থাকলে)', type:'text'},
        {id:'spCondition', label:'কন্ডিশন', type:'select', options:['নতুন','ব্যবহৃত - ভালো','ব্যবহৃত - মাঝারি']},
      ].forEach(f => grid.appendChild(buildDynField(f)));
      wrap.appendChild(grid);

    } else if(pfCategory === 'groceries'){
      const grid = document.createElement('div'); grid.className = 'dyn-fields';
      [
        {id:'grName', label:'পণ্যের নাম', type:'text'},
        {id:'grBrand', label:'ব্র্যান্ড (থাকলে)', type:'text'},
        {id:'grQuantity', label:'পরিমাণ / ওজন', type:'text'},
        {id:'grProdDate', label:'উৎপাদন তারিখ', type:'date'},
        {id:'grExpiry', label:'মেয়াদ উত্তীর্ণের তারিখ', type:'date'},
      ].forEach(f => grid.appendChild(buildDynField(f)));
      wrap.appendChild(grid);

    } else if(pfCategory === 'musical'){
      const grid = document.createElement('div'); grid.className = 'dyn-fields';
      [
        {id:'muType', label:'যন্ত্রের ধরন', type:'text'},
        {id:'muBrand', label:'ব্র্যান্ড (থাকলে)', type:'text'},
        {id:'muCondition', label:'কন্ডিশন', type:'select', options:['নতুন','ব্যবহৃত - ভালো','ব্যবহৃত - মাঝারি']},
      ].forEach(f => grid.appendChild(buildDynField(f)));
      wrap.appendChild(grid);
      wrap.appendChild(buildDynField({id:'muIncludes', label:'এক্সেসরিজ (কেস, স্ট্র্যাপ ইত্যাদি, থাকলে)', type:'textarea'}));

    } else if(pfCategory === 'health'){
      const grid = document.createElement('div'); grid.className = 'dyn-fields';
      [
        {id:'heType', label:'ধরন', type:'text'},
        {id:'heBrand', label:'ব্র্যান্ড (থাকলে)', type:'text'},
        {id:'heQuantity', label:'পরিমাণ', type:'text'},
        {id:'heExpiry', label:'মেয়াদ উত্তীর্ণের তারিখ (থাকলে)', type:'date'},
      ].forEach(f => grid.appendChild(buildDynField(f)));
      wrap.appendChild(grid);

    } else if(pfCategory === 'watch'){
      wrap.appendChild(buildDynField({id:'wBrand', label:'ব্র্যান্ড নাম', type:'text'}));
      const grid = document.createElement('div'); grid.className = 'dyn-fields';
      grid.appendChild(buildDynField({id:'wCountry', label:'কোন দেশের তৈরি', type:'text'}));
      grid.appendChild(buildDynField({id:'wStock', label:'স্টক', type:'text'}));
      wrap.appendChild(grid);

      const colorWrap = document.createElement('div');
      colorWrap.className = 'field';
      colorWrap.innerHTML = '<label>রং বাছাই করুন</label>';
      const crow = document.createElement('div'); crow.className = 'color-swatch-row';
      colorOptions.forEach(c => {
        const sw = document.createElement('div');
        sw.className = 'color-swatch'; sw.style.background = c.hex; sw.title = c.name;
        sw.addEventListener('click', () => {
          crow.querySelectorAll('.color-swatch').forEach(x => x.classList.remove('sel'));
          sw.classList.add('sel'); pfSelectedColor = c.name;
        });
        crow.appendChild(sw);
      });
      colorWrap.appendChild(crow);
      wrap.appendChild(colorWrap);

      wrap.appendChild(buildDynField({id:'wIncludes', label:'সাথে আর কী কী থাকবে (বক্স, ওয়ারেন্টি কার্ড ইত্যাদি)', type:'textarea'}));

    } else if(pfCategory === 'others'){
      wrap.appendChild(buildDynField({id:'oName', label:'পণ্যের নাম (এই পণ্যটি কী)', type:'text'}));
      const grid = document.createElement('div'); grid.className = 'dyn-fields';
      genericFields.filter(f => f.id !== 'gName').forEach(f => { if(f.type === 'textarea'){ wrap.appendChild(buildDynField(f)); } else grid.appendChild(buildDynField(f)); });
      wrap.appendChild(grid);
    }

    if(!pfIsCombo){
      const prosConsLabel = document.createElement('div');
      prosConsLabel.className = 'pf-section-label';
      prosConsLabel.textContent = 'সুবিধা ও অসুবিধা (ঐচ্ছিক)';
      wrap.appendChild(prosConsLabel);
      const pcGrid = document.createElement('div'); pcGrid.className = 'dyn-fields';
      pcGrid.appendChild(buildDynField({id:'proAdv', label:'✅ সুবিধা (যদি থাকে)', type:'textarea'}));
      pcGrid.appendChild(buildDynField({id:'proDisadv', label:'⚠️ অসুবিধা (যদি থাকে)', type:'textarea'}));
      wrap.appendChild(pcGrid);
    }
  }

  function renderComboBuilder(wrap){
    const hint = document.createElement('div');
    hint.style.cssText = 'font-size:11.5px; color:var(--muted); margin:-4px 0 12px; line-height:1.6;';
    hint.textContent = 'কম্বোতে যে যে পণ্য থাকবে তার নাম লিখুন, প্রয়োজনে "+ আরও পণ্য" চেপে নতুন পণ্য যোগ করুন — প্রতিটি পণ্যের ক্যাটাগরি, বিস্তারিত, পরিমাণ ও ব্যবহার আলাদাভাবে দিন।';
    wrap.appendChild(hint);

    const list = document.createElement('div');
    list.className = 'combo-list';
    list.id = 'comboItemsList';
    wrap.appendChild(list);

    function draw(){
      list.innerHTML = '';
      pfComboItems.forEach((item, idx) => {
        const row = document.createElement('div');
        row.className = 'combo-item-row';
        row.innerHTML = \`
          <div class="combo-item-head">
            <span class="combo-item-num">পণ্য \${toBn(idx+1)}</span>
            \${pfComboItems.length > 1 ? \`<button type="button" class="combo-remove-btn" data-id="\${item.id}">✕ মুছুন</button>\` : ''}
          </div>
          <div class="field"><label>পণ্যের নাম</label><input type="text" data-cfield="name" data-id="\${item.id}" value="\${item.name}" placeholder="যেমন: শার্ট / বেল্ট / মানিব্যাগ"></div>
          <div class="dyn-fields">
            <div class="field">
              <label>ক্যাটাগরি</label>
              <select data-cfield="category" data-id="\${item.id}">
                <option value="">বাছাই করুন</option>
                \${Object.entries(comboCatLabels).map(([k,v]) => \`<option value="\${k}" \${item.category===k?'selected':''}>\${v}</option>\`).join('')}
              </select>
            </div>
            <div class="field"><label>পরিমাণ (Quantity)</label><input type="text" data-cfield="quantity" data-id="\${item.id}" value="\${item.quantity}" placeholder="যেমন: ১ পিস"></div>
            <div class="field"><label>ব্যবহার</label><input type="text" data-cfield="usage" data-id="\${item.id}" value="\${item.usage}" placeholder="কী কাজে ব্যবহার হবে"></div>
          </div>
          <div class="field"><label>বিস্তারিত</label><textarea rows="2" data-cfield="details" data-id="\${item.id}" placeholder="এই পণ্যটি সম্পর্কে বিস্তারিত লিখুন...">\${item.details}</textarea></div>
        \`;
        list.appendChild(row);
      });
      list.querySelectorAll('[data-cfield]').forEach(el => {
        const evt = (el.tagName === 'SELECT') ? 'change' : 'input';
        el.addEventListener(evt, () => {
          const id = Number(el.dataset.id);
          const it = pfComboItems.find(c => c.id === id);
          if(it) it[el.dataset.cfield] = el.value;
        });
      });
      list.querySelectorAll('.combo-remove-btn').forEach(b => {
        b.addEventListener('click', () => {
          pfComboItems = pfComboItems.filter(c => c.id !== Number(b.dataset.id));
          draw();
        });
      });
      pfDynValues.comboItems = pfComboItems;
    }
    draw();

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'combo-add-btn';
    addBtn.textContent = '+ আরও পণ্য যোগ করুন';
    addBtn.addEventListener('click', () => {
      pfComboItems.push({ id: comboItemIdCounter++, name:'', category:'', quantity:'', usage:'', details:'' });
      draw();
    });
    wrap.appendChild(addBtn);
  }

  function buildDynField(f){
    const box = document.createElement('div');
    box.className = 'field';
    if(f.type === 'select'){
      box.innerHTML = \`<label>\${f.label}</label><select data-fid="\${f.id}"><option value="">বাছাই করুন</option>\${(f.options||[]).map(o => \`<option value="\${o}">\${o}</option>\`).join('')}</select>\`;
      box.querySelector('select').addEventListener('change', (e) => pfDynValues[f.id] = e.target.value);
    } else if(f.type === 'textarea'){
      box.innerHTML = \`<label>\${f.label}</label><textarea rows="2" data-fid="\${f.id}"></textarea>\`;
      box.querySelector('textarea').addEventListener('input', (e) => pfDynValues[f.id] = e.target.value);
    } else if(f.type === 'file'){
      box.innerHTML = \`<label>\${f.label}</label><input type="file" accept="image/*" data-fid="\${f.id}">\`;
      box.querySelector('input').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if(!file) return;
        const reader = new FileReader();
        reader.onload = () => pfDynValues[f.id] = reader.result;
        reader.readAsDataURL(file);
      });
    } else if(f.type === 'date'){
      box.innerHTML = \`<label>\${f.label}</label><input type="date" data-fid="\${f.id}">\`;
      const dInput = box.querySelector('input');
      dInput.addEventListener('input', (e) => {
        pfDynValues[f.id] = e.target.value;
        dInput.toggleAttribute('data-has-val', !!e.target.value);
      });
      // পুরো বক্সের যেকোনো জায়গায় ক্লিক করলেই ক্যালেন্ডার খুলে যাবে — ডান পাশের আইকনে যাওয়া লাগবে না
      dInput.addEventListener('click', () => { try{ dInput.showPicker && dInput.showPicker(); }catch(err){} });
    } else {
      box.innerHTML = \`<label>\${f.label}</label><input type="text" data-fid="\${f.id}">\`;
      box.querySelector('input').addEventListener('input', (e) => pfDynValues[f.id] = e.target.value);
    }
    return box;
  }

  // ---- offer price -> reason box ----
  const pfOfferPrice = document.getElementById('pfOfferPrice');
  const pfOfferReasonBox = document.getElementById('pfOfferReasonBox');
  pfOfferPrice.addEventListener('input', () => {
    pfOfferReasonBox.classList.toggle('show', !!pfOfferPrice.value && Number(pfOfferPrice.value) > 0);
  });

  // ---- negotiable price toggle ----
  document.getElementById('pfNegotiable').addEventListener('change', (e) => {
    document.getElementById('pfNegotiableNote').classList.toggle('show', e.target.checked);
  });

  // ---- featured toggle — pay with points OR wallet money (user types their own amount) ----
  const pfFeatured = document.getElementById('pfFeatured');
  const pfFeaturedAmtBox = document.getElementById('pfFeaturedAmtBox');
  const REACH_PER_TAKA = 2000;                 // ১ টাকা = আনুমানিক ২,০০০ ভিজিটর রিচ
  const REACH_PER_POINT = REACH_PER_TAKA / 10; // ১০ পয়েন্ট = ৳১ ধরে হিসাব — অর্থাৎ ১ পয়েন্ট = ২০০ রিচ
  let myFeaturePoints = 40;                    // ব্যবহারকারীর অর্জিত পয়েন্ট (ফিচার পোস্টের জন্য ব্যবহারযোগ্য)
  let pfPaymentMethod = null;                  // null | 'point' | 'wallet'
  let pfPointSpend = 0;
  let pfWalletSpend = 0;

  const fpPointAmount = document.getElementById('fpPointAmount');
  const fpWalletAmount = document.getElementById('fpWalletAmount');
  const fmtReach = (n) => Math.round(n).toString().replace(/(\d)(?=(\d\d)+\d\$)/g,'\$1,');

  function renderFeaturePayUI(){
    document.getElementById('fpPointBalanceTxt').textContent = 'আপনার পয়েন্ট: ' + toBn(myFeaturePoints);
    document.getElementById('fpWalletBalanceTxt').textContent = 'ব্যালেন্স: ৳' + toBn(addedMoney);
    document.getElementById('fpPointBtn').classList.toggle('selected', pfPaymentMethod === 'point');
    document.getElementById('fpWalletBtn').classList.toggle('selected', pfPaymentMethod === 'wallet');
  }

  function showFpStatus(html, ok){
    const el = document.getElementById('fpStatus');
    el.innerHTML = html;
    el.classList.add('show');
    el.classList.toggle('ok', ok);
    el.classList.toggle('err', !ok);
  }
  function clearFpStatus(){
    const el = document.getElementById('fpStatus');
    el.classList.remove('show','ok','err');
    el.innerHTML = '';
  }

  fpPointAmount.addEventListener('input', () => {
    const val = parseInt(fpPointAmount.value, 10) || 0;
    pfPointSpend = val;
    if(val <= 0){
      pfPaymentMethod = (pfPaymentMethod === 'point') ? null : pfPaymentMethod;
      renderFeaturePayUI(); clearFpStatus();
      return;
    }
    fpWalletAmount.value = ''; pfWalletSpend = 0;
    if(val > myFeaturePoints){
      pfPaymentMethod = null;
      renderFeaturePayUI();
      showFpStatus('❌ আপনার কাছে এত পয়েন্ট নেই। আপনার বর্তমান পয়েন্ট <b>' + toBn(myFeaturePoints) + '</b>।', false);
      return;
    }
    pfPaymentMethod = 'point';
    renderFeaturePayUI();
    const reach = val * REACH_PER_POINT;
    showFpStatus('✅ <b>' + toBn(val) + ' পয়েন্ট</b> কেটে এই পোস্টটি ফিচার করা হবে — আনুমানিক <b>' + fmtReach(reach) + '</b> জন দেখতে পাবেন।', true);
  });

  fpWalletAmount.addEventListener('input', () => {
    const val = parseInt(fpWalletAmount.value, 10) || 0;
    pfWalletSpend = val;
    if(val <= 0){
      pfPaymentMethod = (pfPaymentMethod === 'wallet') ? null : pfPaymentMethod;
      renderFeaturePayUI(); clearFpStatus();
      return;
    }
    fpPointAmount.value = ''; pfPointSpend = 0;
    if(val > addedMoney){
      pfPaymentMethod = null;
      renderFeaturePayUI();
      showFpStatus('❌ ওয়ালেটে পর্যাপ্ত ব্যালেন্স নেই। আপনার বর্তমান ব্যালেন্স <b>৳' + toBn(addedMoney) + '</b>। <br><button type="button" class="fp-load-btn" id="fpLoadMoneyBtn">➕ টাকা লোড করুন</button>', false);
      const loadBtn = document.getElementById('fpLoadMoneyBtn');
      if(loadBtn) loadBtn.addEventListener('click', () => openAddMoney());
      return;
    }
    pfPaymentMethod = 'wallet';
    renderFeaturePayUI();
    const reach = val * REACH_PER_TAKA;
    showFpStatus('✅ <b>৳' + toBn(val) + '</b> কেটে এই পোস্টটি ফিচার করা হবে — আনুমানিক <b>' + fmtReach(reach) + '</b> জন দেখতে পাবেন।', true);
  });

  pfFeatured.addEventListener('change', () => {
    pfFeaturedAmtBox.classList.toggle('show', pfFeatured.checked);
    if(pfFeatured.checked){
      renderFeaturePayUI();
      clearFpStatus();
    } else {
      pfPaymentMethod = null; pfPointSpend = 0; pfWalletSpend = 0;
      fpPointAmount.value = ''; fpWalletAmount.value = '';
      clearFpStatus();
    }
  });
  document.getElementById('pfFeaturedDetailBtn').addEventListener('click', () => {
    document.getElementById('pfFeaturedDetail').classList.toggle('show');
  });
  document.getElementById('goAdsPlatformBtn').addEventListener('click', () => {
    showToast('📣 বিজ্ঞাপন প্ল্যাটফর্ম শীঘ্রই চালু হবে — এখান থেকে সরাসরি বড় ক্যাম্পেইন চালানো যাবে।');
  });

  // ---- post-publish profile: business page or one-time seller ----
  let myPages = [                   // {id, name, category, avatarEmoji} — ডেমোর জন্য কিছু নমুনা পেজ আগে থেকেই যোগ করা আছে
    { id:'PAGE-DEMO1', name:'করিম ফ্যাশন হাউজ', category:'পোশাক', avatarEmoji:'🏬' },
    { id:'PAGE-DEMO2', name:'রাকিব ইলেকট্রনিক্স জোন', category:'ইলেকট্রনিক্স', avatarEmoji:'🏬' },
    { id:'PAGE-DEMO3', name:'ফাহিমা কসমেটিক্স কর্নার', category:'কসমেটিক্স', avatarEmoji:'🏬' },
  ];
  let pfSelectedPageId = null;
  let pfPageListOpen = false;
  let pfSellerMode = null;          // null | 'page' | 'once'
  let pageIdCounter = 1;

  function renderSellerModeUI(){
    document.getElementById('modePageBtn').classList.toggle('selected', pfSellerMode === 'page');
    document.getElementById('modeOnceBtn').classList.toggle('selected', pfSellerMode === 'once');
    document.getElementById('modePageSub').textContent = myPages.length
      ? (toBn(myPages.length) + ' টি পেজ আছে')
      : 'পেজ তৈরি করুন';

    const freeNote = document.getElementById('durationFreeNote');
    const subNote = document.getElementById('durationSubNote');
    if(pfSellerMode === 'once'){
      freeNote.textContent = '🎁 এক-বারের বিক্রেতা হিসেবে পোস্টটি ৩ দিন দেখানো হবে';
      subNote.textContent = '৩ দিন পর পোস্টটি আর দেখানো হবে না। বেশি দিন চালাতে চাইলে পয়েন্ট অথবা রিচার্জ করা ওয়ালেট থেকে টাকা কেটে নবায়ন (renew) করতে হবে অথবা রিচার্জ করতে হবে। এই অপশনটি "মেয়াদ শেষ / রিনিউ" ট্যাব থেকে করা যাবে।';
    } else {
      freeNote.textContent = '🎁 প্রথম ৭ দিন সম্পূর্ণ ফ্রি চালানো যাবে';
      subNote.textContent = '৭ দিন পর পোস্টটি চালিয়ে যেতে চাইলে পয়েন্ট অথবা রিচার্জ করা ব্যালেন্স থেকে টাকা কেটে নবায়ন (renew) করতে হবে। এই অপশনটি "মেয়াদ শেষ / রিনিউ" ট্যাব থেকে করা যাবে।';
    }

    document.getElementById('pagePanel').classList.toggle('show', pfSellerMode === 'page');
    document.getElementById('oncePanel').classList.toggle('show', pfSellerMode === 'once');

    const pagePanel = document.getElementById('pagePanel');
    if(myPages.length === 0){
      pagePanel.innerHTML = \`
        <div class="page-empty-box">
          <p>আপনি যদি এই মার্কেটপ্লেসে <b>নিয়মিত ব্যবসা</b> করতে চান, তাহলে আগে একটি পেজ তৈরি করুন — এই পেজের নামেই আপনার সব পণ্য পোস্ট হবে এবং ক্রেতারা পেজ প্রোফাইলে আপনার আগের পোস্ট, রিভিউ ও রেটিং দেখতে পাবে।</p>
          <button type="button" class="page-create-btn" id="pageEmptyCreateBtn">➕ পেজ তৈরি করুন</button>
        </div>\`;
      document.getElementById('pageEmptyCreateBtn').addEventListener('click', openCreatePage);
    } else {
      if(!pfSelectedPageId || !myPages.find(pg => pg.id === pfSelectedPageId)){
        pfSelectedPageId = myPages[0].id;
      }
      if(!pfPageListOpen){
        pagePanel.innerHTML = \`
          <div class="page-list">
            <div class="page-chip selected" id="pageOpenListBtn"><span class="pc-ic">🏬</span>আগে করা পেজে যোগ করতে ক্লিক করুন (\${toBn(myPages.length)} টি পেজ)</div>
            <button type="button" class="page-add-btn" id="pageAddMoreBtn">+ নতুন পেজ</button>
          </div>\`;
        document.getElementById('pageOpenListBtn').addEventListener('click', () => {
          pfPageListOpen = true;
          renderSellerModeUI();
        });
        document.getElementById('pageAddMoreBtn').addEventListener('click', openCreatePage);
        return;
      }
      pagePanel.innerHTML = \`
        <div class="page-list" id="pageChipList">
          \${myPages.map(pg => {
            const isSel = pg.id === pfSelectedPageId;
            return \`<div class="page-chip \${isSel ? 'selected' : 'crossed'}" data-page="\${pg.id}"><span class="pc-ic">\${pg.avatarEmoji}</span>\${pg.name}\${!isSel ? '<span class="pc-x">✕</span>' : ''}</div>\`;
          }).join('')}
          <button type="button" class="page-add-btn" id="pageAddMoreBtn">+ নতুন পেজ</button>
        </div>
        <div class="once-note">যে পেজ থেকে এই পণ্যটি প্রকাশ করতে চান সেটি বাছাই করুন — এই পোস্টটি ওই পেজের নামেই প্রকাশ হবে এবং পেজের প্রোফাইলেও দেখাবে।</div>\`;
      pagePanel.querySelectorAll('.page-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          pfSelectedPageId = chip.dataset.page;
          renderSellerModeUI();
        });
      });
      document.getElementById('pageAddMoreBtn').addEventListener('click', openCreatePage);
    }
  }

  document.getElementById('modePageBtn').addEventListener('click', () => {
    pfSellerMode = 'page';
    renderSellerModeUI();
  });
  document.getElementById('modeOnceBtn').addEventListener('click', () => {
    pfSellerMode = 'once';
    renderSellerModeUI();
  });

  // ---- create page modal ----
  const createPageOverlay = document.getElementById('createPageOverlay');
  function openCreatePage(){
    document.getElementById('cpName').value = '';
    document.getElementById('cpCategory').value = '';
    document.getElementById('cpFb').value = '';
    createPageOverlay.classList.add('show');
  }
  function closeCreatePage(){ createPageOverlay.classList.remove('show'); }
  document.getElementById('closeCreatePage').addEventListener('click', closeCreatePage);
  createPageOverlay.addEventListener('click', (e) => { if(e.target === createPageOverlay) closeCreatePage(); });
  document.getElementById('cpCreateBtn').addEventListener('click', () => {
    const name = document.getElementById('cpName').value.trim();
    if(!name){ alert('পেজের নাম দিন।'); return; }
    const category = document.getElementById('cpCategory').value.trim();
    const fbUrl = document.getElementById('cpFb').value.trim();
    const page = { id: 'PAGE-' + (pageIdCounter++), name, category: category || null, avatarEmoji: '🏬', fbUrl: fbUrl || '#' };
    myPages.push(page);
    pfSelectedPageId = page.id;
    pfSellerMode = 'page';
    pfPageListOpen = true;
    closeCreatePage();
    renderSellerModeUI();
    showToast('✅ "' + name + '" পেজটি তৈরি হয়েছে — এখন থেকে এই পেজের নামে পোস্ট করতে পারবেন।');
  });

  // ---- user posts store ----
  let userPosts = [];
  let userPostIdCounter = 1;
  const catIcons = {dress:'👗', shoes:'👟', watch:'⌚', book:'📚', stationery:'✏️', bag:'🎒', electronics:'🔌', cosmetics:'💄', ornaments:'💍', mobile:'📱', computer:'💻', camera:'📷', appliance:'🧺', toys_baby:'🧸', sports:'⚽', groceries:'🛒', musical:'🎸', health:'💊', gaming:'🎮', others:'📦', combo:'🧩'};
  const catLabels = {dress:'পোশাক', shoes:'জুতা', watch:'ঘড়ি', book:'বই', stationery:'স্টেশনারি', bag:'ব্যাগ', electronics:'ইলেকট্রনিক্স', cosmetics:'কসমেটিক্স', ornaments:'অলংকার', others:'অন্যান্য', combo:'কম্বো প্রোডাক্ট'};

  // ---- demo seller profiles ----
  const currentUser = {
    id:'USR-1042', name:'রাকিব হাসান', avatar:null, avatarEmoji:'🧑',
    rating:4.6, ratingCount:38, ratingBreakdown:{5:22,4:9,3:4,2:2,1:1},
    responseRate:'৯৫%', responseTime:'গড়ে ১০ মিনিটের মধ্যে উত্তর দেন',
    whatsapp:'8801712345678', fbUrl:'#',
    phone:'01712345678',
    address:{ division:'ঢাকা', district:'ঢাকা', upazila:'ধামরাই', thana:'ধামরাই সদর', village:'সুতিপাড়া', house:'বাড়ি নং-১২, রোড-৩' },
    reviews:[
      {name:'সুমাইয়া আক্তার', stars:5, text:'পণ্যটি ছবির মতোই পেয়েছি, দ্রুত ডেলিভারি দিয়েছেন।'},
      {name:'তানভীর আহমেদ', stars:4, text:'ভালো মানের পণ্য, প্যাকেজিং আরেকটু ভালো হলে ভালো হতো।'},
      {name:'নুসরাত জাহান', stars:5, text:'বিক্রেতা খুবই আন্তরিক, দামেও সাশ্রয়ী।'},
    ],
  };
  const officialSeller = {
    id:'SHOP-01', name:'পয়েন্ট বাজার অফিসিয়াল', avatar:null, avatarEmoji:'🏪',
    rating:4.9, ratingCount:512, ratingBreakdown:{5:430,4:60,3:15,2:5,1:2},
    responseRate:'৯৯%', responseTime:'গড়ে ৫ মিনিটের মধ্যে উত্তর দেন',
    whatsapp:'8801898765432', fbUrl:'#',
    reviews:[
      {name:'ইমরান খান', stars:5, text:'অফিসিয়াল সেলার, একদম নিশ্চিন্তে কেনা যায়।'},
      {name:'ফাহিমা বেগম', stars:5, text:'সময়মতো ডেলিভারি পেয়েছি, পণ্যও ভালো ছিল।'},
    ],
  };
  document.getElementById('pfSubmitBtn').addEventListener('click', () => {
    const title = document.getElementById('pfTitle').value.trim();
    const details = document.getElementById('pfDetails').value.trim();
    if(title.split(/\s+/).filter(Boolean).length > 100){ alert('পণ্যের শিরোনাম সর্বোচ্চ ১০০ শব্দের মধ্যে লিখুন।'); return; }
    if(details.split(/\s+/).filter(Boolean).length > 1000){ alert('পণ্যের বিস্তারিত বিবরণ সর্বোচ্চ ১০০০ শব্দের মধ্যে লিখুন।'); return; }
    const videoUrlInput = document.getElementById('pfVideoUrl').value.trim();
    const price = parseInt(document.getElementById('pfPrice').value, 10);
    if(!title){ alert('পণ্যের শিরোনাম দিন।'); return; }
    if(videoUrlInput && !getYoutubeEmbedUrl(videoUrlInput)){ alert('সঠিক YouTube ভিডিও লিংক দিন (যেমন: https://www.youtube.com/watch?v=... অথবা https://youtu.be/...)।'); return; }
    if(!pfCategory){ alert('পণ্যের ক্যাটাগরি বাছাই করুন।'); return; }
    if(!pfCondition){ alert('কন্ডিশন বাছাই করুন (নতুন/ব্যবহৃত)।'); return; }
    if(!pfQuality){ alert('মান (Quality) বাছাই করুন।'); return; }
    if(!price){ alert('পণ্যের দাম দিন।'); return; }
    const pfDivisionVal = document.getElementById('pfDivision').value;
    const pfDistrictVal = document.getElementById('pfDistrict').value;
    const pfUpazilaVal = document.getElementById('pfUpazila').value;
    const pfThanaVal = document.getElementById('pfThana').value;
    const pfAreaVal = document.getElementById('pfArea').value.trim();
    if(!pfDivisionVal || !pfDistrictVal || !pfUpazilaVal || !pfThanaVal){ alert('পণ্যের অবস্থান — বিভাগ, জেলা, উপজেলা ও থানা সবগুলো বাছাই করুন।'); return; }
    const postLocation = { division: pfDivisionVal, district: pfDistrictVal, upazila: pfUpazilaVal, thana: pfThanaVal, area: pfAreaVal };

    // ---- resolve who the post will be published under ----
    let postSeller;
    if(pfSellerMode === 'page'){
      if(!pfSelectedPageId || myPages.length === 0){ alert('পোস্ট করার আগে একটি পেজ তৈরি করুন অথবা "এক-বারের বিক্রেতা" অপশন বাছাই করুন।'); return; }
      const pg = myPages.find(p => p.id === pfSelectedPageId);
      postSeller = {
        id: pg.id, name: pg.name, avatarEmoji: pg.avatarEmoji, avatar:null,
        rating:0, ratingCount:0, ratingBreakdown:{5:0,4:0,3:0,2:0,1:0},
        responseRate:'—', responseTime:'নতুন পেজ — এখনো কোনো রেসপন্স ডেটা নেই',
        whatsapp: currentUser.whatsapp, fbUrl: pg.fbUrl || '#', reviews:[], isPage:true,
      };
    } else if(pfSellerMode === 'once'){
      const onceName = document.getElementById('onceName').value.trim();
      const oncePhone = document.getElementById('oncePhone').value.trim();
      const onceWhatsapp = document.getElementById('onceWhatsapp').value.trim();
      const onceFb = document.getElementById('onceFb').value.trim();
      if(!oncePhone){ alert('এক-বারের বিক্রেতা হিসেবে পোস্ট করতে ফোন নম্বর দিতে হবে।'); return; }
      postSeller = {
        id: 'ONE-' + Date.now(), name: onceName || 'ব্যক্তিগত বিক্রেতা', avatarEmoji:'🙍', avatar:null,
        rating:0, ratingCount:0, ratingBreakdown:{5:0,4:0,3:0,2:0,1:0},
        responseRate:'—', responseTime:'এক-বারের বিক্রেতা',
        whatsapp: onceWhatsapp || oncePhone, fbUrl: onceFb ? onceFb : '#',
        reviews:[], isOneTime:true, phone: oncePhone, hasWhatsapp: !!onceWhatsapp, hasFb: !!onceFb,
      };
    } else {
      alert('পোস্টটি কার নামে প্রকাশ হবে তা বাছাই করুন — বিজনেস পেজ অথবা এক-বারের বিক্রেতা।');
      return;
    }

    let featuredAmount = 0, featuredReach = 0, featuredMethod = null;
    if(pfFeatured.checked){
      if(!pfPaymentMethod){ alert('ফিচারড পোস্টের জন্য পয়েন্ট অথবা ওয়ালেট ঘরে কত খরচ করবেন তা লিখুন।'); return; }
      if(pfPaymentMethod === 'point'){
        if(!pfPointSpend || myFeaturePoints < pfPointSpend){ alert('পর্যাপ্ত পয়েন্ট নেই।'); return; }
        myFeaturePoints -= pfPointSpend;
        featuredAmount = pfPointSpend; featuredMethod = 'point'; featuredReach = pfPointSpend * REACH_PER_POINT;
        showToast('⭐ ফিচারড পোস্ট চালু হয়েছে — ' + toBn(pfPointSpend) + ' পয়েন্ট কাটা হয়েছে। আনুমানিক ' + fmtReach(featuredReach) + ' জন দেখবে।');
      } else {
        if(!pfWalletSpend || addedMoney < pfWalletSpend){ alert('পর্যাপ্ত ব্যালেন্স নেই। আগে টাকা যোগ করুন।'); return; }
        addedMoney -= pfWalletSpend;
        renderBalance();
        featuredAmount = pfWalletSpend; featuredMethod = 'wallet'; featuredReach = pfWalletSpend * REACH_PER_TAKA;
        showToast('⭐ ফিচারড পোস্ট চালু হয়েছে — ৳' + toBn(pfWalletSpend) + ' কাটা হয়েছে। আনুমানিক ' + fmtReach(featuredReach) + ' জন দেখবে। নতুন ব্যালেন্স: ৳' + toBn(addedMoney));
      }
    }

    const offerPrice = parseInt(document.getElementById('pfOfferPrice').value, 10) || null;
    const offerReason = document.getElementById('pfOfferReason').value.trim() || null;
    const now = Date.now();
    const durationDays = (pfSellerMode === 'once') ? 3 : 7;
    const post = {
      id: userPostIdCounter++,
      title, details, videoUrl: videoUrlInput || null, condition: pfCondition, quality: pfQuality,
      category: pfCategory, dyn: {...pfDynValues}, color: pfSelectedColor,
      images: pfImages.filter(Boolean),
      price, offerPrice, offerReason, featured: pfFeatured.checked, featuredAmount, featuredReach, featuredMethod,
      createdAt: now, durationDays, expiresAt: now + durationDays*24*60*60*1000,
      views: Math.floor(Math.random()*15), clicks: Math.floor(Math.random()*6), phoneViews: Math.floor(Math.random()*3),
      status: 'running', seller: postSeller, location: postLocation,
      reviewStatus: 'pending', reviewNote: null,
      negotiable: document.getElementById('pfNegotiable').checked, priceRequests: [],
    };
    userPosts.push(post);
    showFloatingReviewNote();
    showToast('✅ আপনার পোস্টটি প্রকাশিত হয়েছে — প্রথম ' + toBn(durationDays) + ' দিন ফ্রি চলবে!');
    // ডেমোর জন্য কিছুক্ষণ পর অ্যাডমিন রিভিউ স্বয়ংক্রিয়ভাবে সম্পন্ন হবে
    setTimeout(() => {
      post.reviewStatus = Math.random() < 0.85 ? 'approved' : 'declined';
      post.reviewNote = post.reviewStatus === 'declined' ? 'পণ্যের ছবি স্পষ্ট নয় অথবা তথ্য অসম্পূর্ণ — আবার সঠিক তথ্যসহ পোস্ট করুন।' : null;
      renderAdminReviewList();
      if(post.reviewStatus === 'approved'){
        showToast('🔔 নোটিফিকেশন: আপনার "' + post.title + '" পোস্টটি অ্যাডমিন অনুমোদন করেছেন — এখন সবাই দেখতে পাচ্ছে।');
      } else {
        showToast('🔔 নোটিফিকেশন: আপনার "' + post.title + '" পোস্টটি অ্যাডমিন গ্রহণ করেননি।');
      }
    }, 6000);
    resetPostForm();
    syncUserPostsToCatalog();
    switchPostTab('running');
  });

  function showFloatingReviewNote(){
    const note = document.createElement('div');
    note.className = 'toast-note review-floating-note show';
    note.textContent = '⏳ আপনার পোস্টটি এডমিন রিভিউর জন্য চেক হবে। অল্প সময়ের মধ্যে রিভিউ শেষে পোস্টটি সাবমিট হয়ে যাবে। পোস্টের আপডেট আপনি নোটিফিকেশনে পাবেন।';
    document.body.appendChild(note);
    setTimeout(() => { note.classList.remove('show'); setTimeout(() => note.remove(), 400); }, 4200);
  }

  function resetPostForm(){
    document.getElementById('pfTitle').value = '';
    document.getElementById('pfDetails').value = '';
    document.getElementById('pfVideoUrl').value = '';
    updatePfTitleCount();
    updatePfDetailsCount();
    document.getElementById('pfPrice').value = '';
    document.getElementById('pfOfferPrice').value = '';
    document.getElementById('pfOfferReason').value = '';
    pfOfferReasonBox.classList.remove('show');
    document.getElementById('pfNegotiable').checked = false;
    document.getElementById('pfNegotiableNote').classList.remove('show');
    pfImages = [null,null,null,null]; renderImgSlots();
    pfCondition = null; pfQuality = null; pfCategory = null; pfSelectedColor = null; pfDynValues = {};
    pfIsCombo = false; pfComboItems = [];
    pfPageListOpen = false;
    document.querySelectorAll('#pfCondition .chip-opt, #pfQuality .chip-opt, .cat-select-item').forEach(x => x.classList.remove('sel'));
    document.getElementById('pfDynamicFields').innerHTML = '';
    pfFeatured.checked = false; pfFeaturedAmtBox.classList.remove('show'); pfPaymentMethod = null; pfPointSpend = 0; pfWalletSpend = 0;
    fpPointAmount.value = ''; fpWalletAmount.value = ''; clearFpStatus();
    document.getElementById('pfFeaturedDetail').classList.remove('show');
    document.getElementById('onceName').value = ''; document.getElementById('oncePhone').value = '';
    document.getElementById('onceWhatsapp').value = ''; document.getElementById('onceFb').value = '';
    document.getElementById('pfArea').value = '';
    resetBdLocationCascade('pfDivision','pfDistrict','pfUpazila','pfThana');
  }

  function fmtCountdown(ms){
    if(ms <= 0) return 'মেয়াদ শেষ';
    const d = Math.floor(ms/86400000), h = Math.floor(ms%86400000/3600000), m = Math.floor(ms%3600000/60000), s = Math.floor(ms%60000/1000);
    return \`\${toBn(d)}দিন \${toBn(h)}ঘ \${toBn(m)}মি \${toBn(s)}সে বাকি\`;
  }
  // "কতক্ষণ আগে" — দাম কমার সময় থেকে কত সময় পার হয়েছে সেটা বাংলায় দেখানোর জন্য
  function timeAgoBn(ts){
    if(!ts) return '';
    const diff = Date.now() - ts;
    if(diff < 60000) return 'এইমাত্র';
    const mins = Math.floor(diff/60000);
    if(mins < 60) return toBn(mins) + ' মিনিট আগে';
    const hours = Math.floor(mins/60);
    if(hours < 24) return toBn(hours) + ' ঘণ্টা আগে';
    const days = Math.floor(hours/24);
    return toBn(days) + ' দিন আগে';
  }

  function renderRunningPosts(){
    const el = document.getElementById('runningPostsList');
    const now = Date.now();
    userPosts.forEach(p => { if(p.status === 'running' && p.expiresAt <= now) p.status = 'expired'; });
    const running = userPosts.filter(p => p.status === 'running');
    if(running.length === 0){ el.innerHTML = '<div class="rp-empty">🗂️ এখনো কোনো চলমান পোস্ট নেই। "নতুন পোস্ট" থেকে একটি পোস্ট করুন।</div>'; return; }
    el.innerHTML = '';
    running.forEach(p => {
      const card = document.createElement('div');
      card.className = 'rp-card';
      const thumb = p.images[0] ? \`<img src="\${p.images[0]}">\` : catIcons[p.category];
      card.innerHTML = \`
        <div class="rp-thumb">\${thumb}</div>
        <div class="rp-main">
          <div class="rp-title">\${p.title}</div>
          <div class="rp-badges">
            <span class="rp-badge">\${catLabels[p.category]}</span>
            <span class="rp-badge">\${p.condition}</span>
            \${p.featured ? '<span class="rp-badge gold">⭐ ফিচারড</span>' : ''}
          </div>
          <div class="rp-stats">
            <span>👀 ভিউ: <b>\${toBn(p.views)}</b></span>
            <span>🖱️ ক্লিক: <b>\${toBn(p.clicks)}</b></span>
            <span>📞 নম্বর দেখেছে: <b>\${toBn(p.phoneViews)}</b></span>
            <span>💰 বর্তমান দাম: <b>৳\${toBn(p.offerPrice || p.price)}</b></span>
          </div>
          <button type="button" class="price-drop-btn" data-drop-id="\${p.id}">🔻 দাম কমান</button>
        </div>
        <div class="rp-countdown" data-exp="\${p.expiresAt}">\${fmtCountdown(p.expiresAt - now)}</div>
      \`;
      card.querySelector('[data-drop-id]').addEventListener('click', (e) => { e.stopPropagation(); promptPriceDrop(p); });
      el.appendChild(card);
    });
  }

  // ---------- Price Drop Alert ----------
  function promptPriceDrop(post){
    const currentPrice = post.offerPrice || post.price;
    const input = prompt('নতুন দাম লিখুন (বর্তমান দাম: ৳' + currentPrice + '):', currentPrice);
    if(input === null) return;
    const newPrice = parseInt(input, 10);
    if(!newPrice || newPrice <= 0){ alert('সঠিক দাম লিখুন।'); return; }
    if(newPrice >= currentPrice){ alert('নতুন দাম আগের দামের চেয়ে কম হতে হবে।'); return; }
    const drop = currentPrice - newPrice;
    const pct = Math.round(drop / currentPrice * 100);
    if(post.offerPrice){ post.offerPrice = newPrice; } else { post.price = newPrice; }
    const savedKey = 'u' + post.id;
    const wasSaved = isSaved(savedKey);
    priceDropFeed.unshift({
      productId: savedKey,
      productName: post.title,
      thumb: post.images[0] || null,
      icon: catIcons[post.category],
      oldPrice: currentPrice, newPrice, drop, pct,
      timestamp: Date.now(),
      date: new Date().toLocaleDateString('bn-BD'), sellerName: (post.seller && post.seller.name) || currentUser.name,
      savedByUser: wasSaved,
    });
    showToast('🔻 Price reduced by ৳' + toBn(drop) + (wasSaved ? ' — আপনি এই পণ্যটি সেভ করে রেখেছিলেন, নোটিফিকেশনে জানানো হয়েছে!' : ''));
    syncUserPostsToCatalog();
    renderRunningPosts();
  }

  // ---------- Near Me ----------
  function locationMatches(loc){
    if(!loc || !nearMeLocation) return false;
    if(nearMeLocation.division && loc.division !== nearMeLocation.division) return false;
    if(nearMeLocation.district && loc.district !== nearMeLocation.district) return false;
    if(nearMeLocation.upazila && loc.upazila !== nearMeLocation.upazila) return false;
    return true;
  }
  const nearMeBtnDefaultText = '📍 আমার লোকেশন';
  function applyNearMe(loc){
    nearMeLocation = loc;
    nearMeActive = true;
    const nearMeBtnEl = document.getElementById('nearMeBtn');
    nearMeBtnEl.classList.remove('active');
    void nearMeBtnEl.offsetWidth; // রিফ্লো ফোর্স করে — বারবার ক্লিক করলেও পালস এফেক্টটা প্রতিবার নতুন করে চলে
    nearMeBtnEl.classList.add('active');
    nearMeBtnEl.textContent = '✅ ' + (loc.upazila || loc.district || loc.division);
    const banner = document.getElementById('nearMeBanner');
    banner.classList.add('show');
    document.getElementById('nearMeBannerText').textContent = '📍 ' + loc.upazila + ', ' + loc.district + ', ' + loc.division + ' এর কাছাকাছি পণ্য দেখানো হচ্ছে';
    document.getElementById('nearMeOverlay').classList.remove('show');
    renderCatalog();
  }
  function clearNearMe(){
    nearMeActive = false;
    nearMeLocation = null;
    const nearMeBtnEl = document.getElementById('nearMeBtn');
    nearMeBtnEl.classList.remove('active');
    nearMeBtnEl.textContent = nearMeBtnDefaultText;
    document.getElementById('nearMeBanner').classList.remove('show');
    renderCatalog();
  }
  // ---- Real GPS-based auto location detection (used by both the header pin button and the modal's detect button) ----
  // বাগ ফিক্স: কিছু এনভায়রনমেন্টে (যেমন: file:// থেকে খোলা পেজ, বা এমবেডেড/স্যান্ডবক্সড iframe যেখানে লোকেশন পারমিশন ব্লকড) navigator.geolocation.getCurrentPosition()
  // সিঙ্ক্রোনাসভাবেই এরর থ্রো করতে পারে — সেটা আগে কোথাও ধরা হচ্ছিল না, ফলে বাটনটা "📡 লোকেশন খুঁজছি..." অবস্থায় চিরকালের জন্য আটকে/disabled থেকে যেত।
  // এখন secure-context/সাপোর্ট আগেভাগে চেক করা হচ্ছে এবং পুরো কলটা try/catch দিয়ে মোড়ানো — যেকোনো পরিস্থিতিতেই বাটন আটকে না থেকে হয় সফল হবে, নাহলে সাথে সাথে ম্যানুয়াল এলাকা বাছাইয়ের অপশন দেখাবে।
  function runAutoLocationDetect({ onStart, onStatus, onSuccess, onFail }){
    if(onStart) onStart();
    const fail = (msg) => { if(onFail) onFail(msg); };
    if(!navigator.geolocation || (typeof window.isSecureContext === 'boolean' && !window.isSecureContext)){
      fail('এই ব্রাউজার/কানেকশনে লোকেশন সার্ভিস ব্যবহার করা যাচ্ছে না — নিচে থেকে নিজে বেছে নিন।');
      return;
    }
    if(onStatus) onStatus('📡 আপনার লোকেশন খুঁজে বের করা হচ্ছে...');
    try{
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          fetch(\`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=\${latitude}&longitude=\${longitude}&localityLanguage=bn\`)
            .then(r => r.json())
            .then(data => {
              const guessText = [data.locality, data.city, data.principalSubdivision, data.localityInfo && data.localityInfo.administrative ? data.localityInfo.administrative.map(a=>a.name).join(' ') : ''].filter(Boolean).join(' ');
              const match = matchBDLocationFromText(guessText);
              if(match){
                if(onSuccess) onSuccess(match);
              } else {
                // couldn't confidently map GPS text to our district list — fall back to a nearby demo match so the flow still completes
                const fallback = demoLocations[Math.floor(Math.random()*demoLocations.length)];
                if(onSuccess) onSuccess(fallback, true);
              }
            })
            .catch(() => {
              const fallback = demoLocations[Math.floor(Math.random()*demoLocations.length)];
              if(onSuccess) onSuccess(fallback, true);
            });
        },
        (err) => {
          fail('লোকেশন অ্যাক্সেসের অনুমতি পাওয়া যায়নি — নিচে থেকে নিজে বেছে নিন।');
        },
        { enableHighAccuracy:true, timeout:8000 }
      );
    } catch(e){
      // কোনো কারণে getCurrentPosition কলটাই ব্যর্থ/ব্লকড হলে (যেমন permissions-policy) বাটন আটকে না থেকে সাথে সাথে ম্যানুয়াল অপশন দেখানো হবে
      fail('এই ব্রাউজার/কানেকশনে লোকেশন সার্ভিস ব্যবহার করা যাচ্ছে না — নিচে থেকে নিজে বেছে নিন।');
    }
  }

  document.getElementById('nearMeBtn').addEventListener('click', () => {
    const btn = document.getElementById('nearMeBtn');
    runAutoLocationDetect({
      onStart: () => { btn.disabled = true; btn.classList.remove('active'); btn.textContent = '📡 লোকেশন খুঁজছি...'; },
      onSuccess: (loc) => { btn.disabled = false; applyNearMe(loc); },
      onFail: () => { btn.disabled = false; btn.textContent = nearMeBtnDefaultText; document.getElementById('nearMeOverlay').classList.add('show'); },
    });
  });
  document.getElementById('closeNearMe').addEventListener('click', () => document.getElementById('nearMeOverlay').classList.remove('show'));
  document.getElementById('clearNearMeBtn').addEventListener('click', clearNearMe);
  document.getElementById('nmDetectBtn').addEventListener('click', () => {
    const statusEl = document.getElementById('nmDetectStatus');
    const btn = document.getElementById('nmDetectBtn');
    runAutoLocationDetect({
      onStart: () => { btn.disabled = true; statusEl.style.color = 'var(--muted)'; },
      onStatus: (msg) => { statusEl.textContent = msg; },
      onSuccess: (guess) => {
        document.getElementById('nmDivision').value = guess.division;
        document.getElementById('nmDistrict').value = guess.district;
        document.getElementById('nmUpazila').value = guess.upazila;
        statusEl.style.color = 'var(--green)';
        statusEl.textContent = '✅ পাওয়া গেছে: ' + guess.upazila + ', ' + guess.district + ' — পণ্য দেখানো হচ্ছে...';
        btn.disabled = false;
        setTimeout(() => applyNearMe(guess), 500);
      },
      onFail: (msg) => {
        statusEl.style.color = 'var(--red)';
        statusEl.textContent = '⚠️ ' + msg;
        btn.disabled = false;
      },
    });
  });
  document.getElementById('nmApplyBtn').addEventListener('click', () => {
    const division = document.getElementById('nmDivision').value;
    const district = document.getElementById('nmDistrict').value.trim();
    const upazila = document.getElementById('nmUpazila').value.trim();
    if(!district || !upazila){ alert('জেলা ও উপজেলা লিখুন।'); return; }
    applyNearMe({division, district, upazila});
  });

  // ---------- Buyer Dashboard ----------
  const buyerDashOverlay = document.getElementById('buyerDashOverlay');
  document.getElementById('dashboardBtn').addEventListener('click', () => {
    document.getElementById('dashUserAvatar').textContent = currentUser.avatarEmoji || '🧑';
    document.getElementById('dashUserName').textContent = currentUser.name;
    buyerDashOverlay.classList.add('show');
    switchBuyerDashTab('orders');
  });
  document.getElementById('closeBuyerDash').addEventListener('click', () => buyerDashOverlay.classList.remove('show'));
  buyerDashOverlay.addEventListener('click', (e) => { if(e.target === buyerDashOverlay) buyerDashOverlay.classList.remove('show'); });
  document.querySelectorAll('[data-bdtab]').forEach(tab => tab.addEventListener('click', () => switchBuyerDashTab(tab.dataset.bdtab)));

  function openBuyerDashTab(tabName){
    document.getElementById('dashUserAvatar').textContent = currentUser.avatarEmoji || '🧑';
    document.getElementById('dashUserName').textContent = currentUser.name;
    buyerDashOverlay.classList.add('show');
    switchBuyerDashTab(tabName);
  }
  document.getElementById('ybWishlistBtn').addEventListener('click', () => openBuyerDashTab('saved'));
  document.getElementById('ybViewedBtn').addEventListener('click', () => openBuyerDashTab('viewed'));

  const bdPanelIds = {
    orders:'bdOrders', purchased:'bdPurchased', payments:'bdPayments', gifts:'bdGifts',
    viewed:'bdViewed', saved:'bdSaved', drops:'bdDrops', newposts:'bdNewPosts',
    messages:'bdMessages', reviews:'bdReviews', followed:'bdFollowed', liked:'bdLiked', profile:'bdProfile',
  };
  function switchBuyerDashTab(name){
    document.querySelectorAll('[data-bdtab]').forEach(t => t.classList.toggle('active', t.dataset.bdtab === name));
    Object.values(bdPanelIds).forEach(pid => document.getElementById(pid).classList.remove('active'));
    document.getElementById(bdPanelIds[name]).classList.add('active');
    const renderers = {
      orders: renderBdOrders, purchased: renderBdPurchased, payments: renderBdPayments, gifts: renderBdGifts,
      viewed: renderBdViewed, saved: renderBdSaved, drops: renderBdDrops, newposts: renderBdNewPosts,
      messages: renderBdMessages, reviews: renderBdReviews, followed: renderBdFollowed, liked: renderBdLiked,
      profile: renderBdProfile,
    };
    if(renderers[name]) renderers[name]();
  }
  function findAnyProduct(id){
    return allProducts.find(p => String(p.id) === String(id)) || userPostAsProduct(id);
  }

  // ---- viewed products ----
  function trackViewedProduct(item){
    if(!item || item.id === undefined) return;
    const vid = String(item.id);
    viewedProductIds = viewedProductIds.filter(id => id !== vid);
    viewedProductIds.unshift(vid);
    // এখন কোনো কাট-অফ/লিমিট নেই — ইউজার যতগুলো পণ্যই ক্লিক করে দেখুক না কেন, সবগুলোই "দেখা পণ্য"-তে (সবচেয়ে সাম্প্রতিকটা সবার উপরে) দেখানো হবে
  }
  function renderBdViewed(){
    const el = document.getElementById('bdViewedList');
    const items = viewedProductIds.map(findAnyProduct).filter(Boolean);
    if(items.length === 0){ el.innerHTML = '<div class="bd-empty">👁️ এখনো কোনো পণ্য দেখেননি।</div>'; return; }
    el.innerHTML = items.map(p => \`
      <div class="bd-list-item">
        <b class="bd-saved-link" data-pid="\${p.id}">\${p.icon || '📦'} \${p.name}</b><br>
        মূল্য: ৳\${toBn(p.isUserPost ? p.priceOverride : p.extra)}
      </div>\`).join('');
    el.querySelectorAll('.bd-saved-link').forEach(link => {
      link.addEventListener('click', () => {
        const item = items.find(p => String(p.id) === link.dataset.pid);
        if(!item) return;
        buyerDashOverlay.classList.remove('show');
        openModal(item);
      });
    });
  }

  // ---- saved products (existing feature) ----
  function renderBdSaved(){
    const el = document.getElementById('bdSavedList');
    const items = [...savedProductIds].map(findAnyProduct).filter(Boolean);
    if(items.length === 0){ el.innerHTML = '<div class="bd-empty">♡ এখনো কোনো পণ্য সেভ করেননি।</div>'; return; }
    el.innerHTML = items.map(p => \`
      <div class="bd-list-item">
        <b class="bd-saved-link" data-pid="\${p.id}">\${p.icon || '📦'} \${p.name}</b><br>
        মূল্য: ৳\${toBn(p.isUserPost ? p.priceOverride : p.extra)}
      </div>\`).join('');
    el.querySelectorAll('.bd-saved-link').forEach(link => {
      link.addEventListener('click', () => {
        const item = items.find(p => String(p.id) === link.dataset.pid);
        if(!item) return;
        buyerDashOverlay.classList.remove('show');
        openModal(item);
      });
    });
  }

  // ---- orders / purchased / payments / gifts (all derived from myOrders) ----
  function bdOrderCard(o, opts){
    opts = opts || {};
    const statusClass = o.status === 'ডেলিভারি সম্পন্ন' ? ' done' : '';
    const itemsHtml = o.items.map(it => {
      const name = (typeof it === 'string') ? it : it.name;
      const id = (typeof it === 'string') ? null : it.id;
      return id != null
        ? \`<span class="bd-order-item-link" data-pid="\${id}">\${name}</span>\`
        : \`<span>\${name}</span>\`;
    }).join(', ');
    return \`
      <div class="bd-order-card">
        <div class="bd-order-top">
          <span class="bd-order-id">\${o.id} • \${o.date}</span>
          <span class="bd-order-status\${statusClass}">\${o.status}</span>
        </div>
        <div class="bd-order-items">\${itemsHtml}</div>
        <div class="bd-order-meta">
          <span>🏬 \${o.seller.name}</span>
          <span>💰 মোট ৳\${toBn(o.total)}</span>
          <span>\${o.payType === 'advance' ? '⚡ অগ্রিম পরিশোধ' : '💵 ক্যাশ অন ডেলিভারি'}</span>
          <span>🚚 \${o.courier || '-'}</span>
        </div>
        \${o.isGift ? \`<span class="bd-order-gift">🎁 উপহার — প্রাপক: \${o.giftRecipient}</span>\` : ''}
        \${opts.showPay ? \`
          <div class="bd-pay-row"><span>এখনই পরিশোধিত</span><span>৳\${toBn(o.paidNow)}</span></div>
          <div class="bd-pay-row total"><span>ডেলিভারিতে বাকি</span><span>৳\${toBn(o.dueOnDelivery)}</span></div>
        \` : ''}
      </div>\`;
  }
  function wireOrderItemLinks(el){
    el.querySelectorAll('.bd-order-item-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.stopPropagation();
        const item = findAnyProduct(link.dataset.pid);
        if(!item) return;
        buyerDashOverlay.classList.remove('show');
        openModal(item);
      });
    });
  }
  function renderBdOrders(){
    const el = document.getElementById('bdOrdersList');
    const items = myOrders.filter(o => o.status !== 'ডেলিভারি সম্পন্ন');
    if(items.length === 0){ el.innerHTML = '<div class="bd-empty">📦 এখনো কোনো চলমান অর্ডার নেই।</div>'; return; }
    el.innerHTML = items.map(o => bdOrderCard(o)).join('');
    wireOrderItemLinks(el);
  }
  function renderBdPurchased(){
    const el = document.getElementById('bdPurchasedList');
    const items = myOrders.filter(o => o.status === 'ডেলিভারি সম্পন্ন');
    if(items.length === 0){ el.innerHTML = '<div class="bd-empty">🧾 এখনো কোনো পণ্য ডেলিভারি সম্পন্ন হয়নি।</div>'; return; }
    el.innerHTML = items.map(o => bdOrderCard(o)).join('');
    wireOrderItemLinks(el);
  }
  function renderBdPayments(){
    const el = document.getElementById('bdPaymentsList');
    if(myOrders.length === 0){ el.innerHTML = '<div class="bd-empty">💳 এখনো কোনো অর্ডারের পেমেন্ট তথ্য নেই।</div>'; return; }
    const totalPaid = myOrders.reduce((s,o) => s + o.paidNow, 0);
    const totalDue = myOrders.reduce((s,o) => s + o.dueOnDelivery, 0);
    el.innerHTML = \`
      <div class="bd-order-card">
        <div class="bd-order-top"><span class="bd-order-id">সার্বিক সামারি</span></div>
        <div class="bd-pay-row"><span>সর্বমোট পরিশোধিত (ওয়ালেট/পয়েন্ট/অগ্রিম)</span><span>৳\${toBn(totalPaid)}</span></div>
        <div class="bd-pay-row total"><span>ডেলিভারিতে সর্বমোট বাকি (COD)</span><span>৳\${toBn(totalDue)}</span></div>
      </div>
    \` + myOrders.map(o => bdOrderCard(o, {showPay:true})).join('');
    wireOrderItemLinks(el);
  }
  function renderBdGifts(){
    const el = document.getElementById('bdGiftsList');
    const items = myOrders.filter(o => o.isGift);
    if(items.length === 0){ el.innerHTML = '<div class="bd-empty">🎁 এখনো কোনো উপহার পাঠাননি।</div>'; return; }
    el.innerHTML = items.map(o => bdOrderCard(o)).join('');
    wireOrderItemLinks(el);
  }

  // ---- followed sellers / liked pages ----
  function renderBdFollowed(){
    const el = document.getElementById('bdFollowedList');
    if(followedSellerIds.size === 0){ el.innerHTML = '<div class="bd-empty">🏬 এখনো কোনো বিক্রেতা ফলো করেননি।</div>'; return; }
    el.innerHTML = [...followedSellerIds].map(id => {
      const s = followedSellerObjs.get(id);
      return \`<div class="bd-list-item" data-sid="\${id}" style="cursor:pointer;">🏬 <b>\${s ? s.name : 'বিক্রেতা ID: ' + id}</b>\${s ? ' — ⭐ ' + s.rating.toFixed(1) : ''}</div>\`;
    }).join('');
    el.querySelectorAll('.bd-list-item').forEach(elm => {
      elm.addEventListener('click', () => {
        const s = followedSellerObjs.get(elm.dataset.sid);
        if(s){ buyerDashOverlay.classList.remove('show'); openVendorProfile(s, 'posts'); }
      });
    });
  }
  function renderBdLiked(){
    const el = document.getElementById('bdLikedList');
    if(likedPageIds.size === 0){ el.innerHTML = '<div class="bd-empty">👍 এখনো কোনো মার্কেটপ্লেস পেজ লাইক করেননি।</div>'; return; }
    el.innerHTML = [...likedPageIds].map(id => {
      const s = likedPageObjs.get(id);
      return \`<div class="bd-list-item" data-sid="\${id}" style="cursor:pointer;">👍 <b>\${s ? s.name : 'পেজ ID: ' + id}</b></div>\`;
    }).join('');
    el.querySelectorAll('.bd-list-item').forEach(elm => {
      elm.addEventListener('click', () => {
        const s = likedPageObjs.get(elm.dataset.sid);
        if(s){ buyerDashOverlay.classList.remove('show'); openVendorProfile(s, 'posts'); }
      });
    });
  }

  // ---- price drops / new posts (existing features) ----
  function renderBdDrops(){
    const el = document.getElementById('bdDropsList');
    if(priceDropFeed.length === 0){ el.innerHTML = '<div class="bd-empty">🔻 এখনো কোনো দাম কমানোর ঘটনা নেই।</div>'; return; }
    el.innerHTML = priceDropFeed.map(d => \`
      <div class="drop-feed-item">
        <div class="drop-feed-thumb">\${d.thumb ? \`<img src="\${d.thumb}">\` : (d.icon || '🔻')}</div>
        <div class="drop-feed-body">
          <div class="drop-feed-top">
            <span class="drop-feed-name\${d.productId ? ' bd-order-item-link' : ''}"\${d.productId ? \` data-pid="\${d.productId}"\` : ''}>\${d.productName}</span>
            <span class="drop-feed-pct">−\${toBn(d.pct != null ? d.pct : Math.round(d.drop/d.oldPrice*100))}%</span>
          </div>
          <div class="drop-feed-price">
            <span class="drop-feed-old">৳\${toBn(d.oldPrice)}</span>
            <span class="drop-feed-new">৳\${toBn(d.newPrice)}</span>
            <span class="drop-feed-save">৳\${toBn(d.drop)} সাশ্রয়</span>
          </div>
          <div class="drop-feed-meta">
            <span class="drop-time-ago" data-ts="\${d.timestamp || 0}">\${d.timestamp ? timeAgoBn(d.timestamp) : d.date}</span>
            \${d.savedByUser ? '<span style="color:var(--green); font-weight:600;">✅ আপনি এই পণ্যটি সেভ করেছিলেন</span>' : ''}
          </div>
        </div>
      </div>\`).join('');
    wireOrderItemLinks(el);
  }
  function renderBdNewPosts(){
    const el = document.getElementById('bdNewPostsList');
    const posts = userPosts.filter(p => p.status === 'running' && p.seller && followedSellerIds.has(String(p.seller.id)));
    if(posts.length === 0){ el.innerHTML = '<div class="bd-empty">🆕 ফলো করা বিক্রেতাদের কোনো নতুন পোস্ট নেই।</div>'; return; }
    el.innerHTML = posts.map(p => \`<div class="bd-list-item"><span class="bd-order-item-link" data-pid="u\${p.id}">🆕 <b>\${p.title}</b></span> — ৳\${toBn(p.offerPrice || p.price)} (বিক্রেতা: \${p.seller.name})</div>\`).join('');
    wireOrderItemLinks(el);
  }

  // ---- seller messages ----
  function getOrCreateThread(seller){
    const key = String(seller.id);
    if(!sellerThreads.has(key)) sellerThreads.set(key, { seller, messages: [] });
    return sellerThreads.get(key);
  }
  function timeNow(){ return new Date().toLocaleTimeString('bn-BD', {hour:'2-digit', minute:'2-digit'}); }
  let activeChatSellerId = null;
  let activeChatSeller = null;
  let activeChatProduct = null;
  function productThumb(p){
    if(!p) return '';
    return p.image ? \`<img src="\${p.image}" alt="">\` : \`<span class="cpb-ic">\${catIcons[p.category] || '🧩'}</span>\`;
  }
  function openChat(seller, product){
    if(!seller) return;
    const thread = getOrCreateThread(seller);
    activeChatSellerId = String(seller.id);
    activeChatSeller = seller;
    activeChatProduct = product || null;
    const isMinimal = !!seller.isOneTime;
    document.getElementById('chatSellerAvatar').textContent = seller.avatarEmoji || '🧑';
    document.getElementById('chatSellerName').textContent = seller.name;
    document.getElementById('chatSellerId').textContent = isMinimal ? 'এক-বারের বিক্রেতা' : 'ID: ' + seller.id + ' • প্রোফাইল দেখতে ক্লিক করুন';

    const barEl = document.getElementById('chatProductBar');
    if(product){
      barEl.style.display = 'flex';
      barEl.style.cursor = 'pointer';
      barEl.dataset.pid = product.id;
      barEl.innerHTML = \`
        \${productThumb(product)}
        <div class="chat-product-bar-info">
          <div class="chat-product-bar-tag">এই পণ্য নিয়ে কথা হচ্ছে — বিস্তারিত দেখতে ক্লিক করুন</div>
          <div class="chat-product-bar-name">\${product.name}</div>
          <div class="chat-product-bar-price">৳\${toBn(product.priceOverride != null ? product.priceOverride : (product.extra||0))}</div>
        </div>\`;
      barEl.onclick = () => {
        const item = findAnyProduct(product.id) || product;
        document.getElementById('chatOverlay').classList.remove('show');
        openModal(item);
      };
      // auto-insert the product's image/price/basic details into the thread once, so both buyer & seller can see exactly which product this is about
      const last = thread.messages[thread.messages.length - 1];
      const alreadyShown = last && last.type === 'product' && String(last.product.id) === String(product.id);
      const anyShown = thread.messages.some(m => m.type === 'product' && String(m.product.id) === String(product.id));
      if(!alreadyShown && !anyShown){
        thread.messages.push({ type:'product', from:'system', time: timeNow(), product:{
          id: product.id, name: product.name, image: product.image || null,
          price: product.priceOverride != null ? product.priceOverride : (product.extra||0),
          category: product.category, desc: product.desc || null,
        }});
      }
    } else {
      barEl.style.display = 'none';
      barEl.innerHTML = '';
    }

    renderChatMessages();
    document.getElementById('chatOverlay').classList.add('show');
    setTimeout(() => document.getElementById('chatInput').focus(), 100);
  }
  function renderChatMessages(){
    const thread = sellerThreads.get(activeChatSellerId);
    const el = document.getElementById('chatMessages');
    if(!thread || thread.messages.length === 0){
      el.innerHTML = '<div class="bd-empty">💬 এখনো কোনো মেসেজ নেই — নিচে লিখে শুরু করুন।</div>';
      return;
    }
    el.innerHTML = thread.messages.map(m => {
      if(m.type === 'product'){
        return \`
          <div class="chat-bubble-product" data-pid="\${m.product.id}">
            \${productThumb(m.product)}
            <div class="chat-bubble-product-body">
              <div class="chat-bubble-product-tag">🛍️ পণ্য শেয়ার করা হয়েছে — বিস্তারিত দেখতে ক্লিক করুন</div>
              <div class="chat-bubble-product-name">\${m.product.name}</div>
              <div class="chat-bubble-product-price">৳\${toBn(m.product.price)}</div>
            </div>
          </div>\`;
      }
      return \`<div class="chat-bubble \${m.from}">\${m.text}<span class="chat-bubble-time">\${m.time}</span></div>\`;
    }).join('');
    el.querySelectorAll('.chat-bubble-product').forEach(bubble => {
      bubble.addEventListener('click', () => {
        const item = findAnyProduct(bubble.dataset.pid);
        if(!item) return;
        document.getElementById('chatOverlay').classList.remove('show');
        openModal(item);
      });
    });
    el.scrollTop = el.scrollHeight;
  }
  function sendChatMessage(){
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    if(!text || !activeChatSellerId) return;
    const thread = sellerThreads.get(activeChatSellerId);
    thread.messages.push({from:'buyer', text, time: timeNow()});
    input.value = '';
    renderChatMessages();
    // demo auto-reply from seller, so the thread feels alive
    setTimeout(() => {
      thread.messages.push({from:'seller', text:'ধন্যবাদ, আপনার মেসেজ পেয়েছি — শীঘ্রই বিস্তারিত জানাচ্ছি।', time: timeNow()});
      renderChatMessages();
    }, 1000);
  }
  document.getElementById('chatSendBtn').addEventListener('click', sendChatMessage);
  document.getElementById('chatInput').addEventListener('keydown', (e) => { if(e.key === 'Enter') sendChatMessage(); });
  document.getElementById('closeChat').addEventListener('click', () => document.getElementById('chatOverlay').classList.remove('show'));
  document.getElementById('chatOverlay').addEventListener('click', (e) => { if(e.target === document.getElementById('chatOverlay')) document.getElementById('chatOverlay').classList.remove('show'); });
  // clicking the seller's name/ID/avatar in the chat header jumps straight to their page/profile
  document.getElementById('chatHeadClickable').addEventListener('click', () => {
    if(!activeChatSeller) return;
    document.getElementById('chatOverlay').classList.remove('show');
    openVendorProfile(activeChatSeller, 'posts');
  });

  function renderBdMessages(){
    const el = document.getElementById('bdMessagesList');
    const threads = [...sellerThreads.values()].filter(t => t.messages.length > 0);
    if(threads.length === 0){ el.innerHTML = '<div class="bd-empty">💬 এখনো কোনো বিক্রেতাকে মেসেজ পাঠাননি।</div>'; return; }
    el.innerHTML = threads.map(t => {
      const last = t.messages[t.messages.length - 1];
      return \`
        <div class="bd-thread-item" data-sid="\${t.seller.id}">
          <div class="bd-thread-avatar">\${t.seller.avatarEmoji || '🧑'}</div>
          <div style="min-width:0;">
            <div class="bd-thread-name">\${t.seller.name}</div>
            <div class="bd-thread-preview">\${last.from === 'buyer' ? 'আপনি: ' : ''}\${last.text}</div>
          </div>
          <div class="bd-thread-time">\${last.time}</div>
        </div>\`;
    }).join('');
    el.querySelectorAll('.bd-thread-item').forEach(elm => {
      elm.addEventListener('click', () => {
        const t = sellerThreads.get(elm.dataset.sid);
        if(t){ buyerDashOverlay.classList.remove('show'); openChat(t.seller); }
      });
    });
  }

  // ---- reviews given to sellers ----
  function renderBdReviews(){
    const el = document.getElementById('bdReviewsList');
    if(myReviewsGiven.length === 0){ el.innerHTML = '<div class="bd-empty">📝 এখনো কোনো বিক্রেতাকে রিভিউ দেননি।</div>'; return; }
    el.innerHTML = myReviewsGiven.map(r => \`
      <div class="bd-list-item">
        <b>\${r.sellerName}</b> — \${'⭐'.repeat(r.stars)}\${'☆'.repeat(5-r.stars)} <span style="color:var(--muted); font-size:11px;">(\${r.date})</span><br>
        \${r.text}
      </div>\`).join('');
  }

  // ---- address & profile ----
  function renderBdProfile(){
    document.getElementById('bdProfileName').value = currentUser.name;
    document.getElementById('bdProfilePhone').value = currentUser.phone || '';
    presetBdLocationCascade('bdProfileDivision','bdProfileDistrict','bdProfileUpazila','bdProfileThana', currentUser.address);
    document.getElementById('bdProfileVillage').value = currentUser.address.village;
    document.getElementById('bdProfileHouse').value = currentUser.address.house;
    document.getElementById('bdProfileSavedNote').classList.remove('show');
  }
  document.getElementById('bdProfileSaveBtn').addEventListener('click', () => {
    const name = document.getElementById('bdProfileName').value.trim();
    const phone = document.getElementById('bdProfilePhone').value.trim();
    if(!name || !phone){ alert('নাম ও ফোন নম্বর দিন।'); return; }
    currentUser.name = name;
    currentUser.phone = phone;
    currentUser.address = {
      division: document.getElementById('bdProfileDivision').value,
      district: document.getElementById('bdProfileDistrict').value.trim(),
      upazila: document.getElementById('bdProfileUpazila').value.trim(),
      thana: document.getElementById('bdProfileThana').value.trim(),
      village: document.getElementById('bdProfileVillage').value.trim(),
      house: document.getElementById('bdProfileHouse').value.trim(),
    };
    document.getElementById('dashUserName').textContent = currentUser.name;
    document.getElementById('bdProfileSavedNote').classList.add('show');
    showToast('✅ প্রোফাইল সংরক্ষণ করা হয়েছে।');
  });

  // ---------- Seller Dashboard ----------
  let activeSdashKey = null;
  function renderSellerDashboard(){
    const el = document.getElementById('sellerDashGrid');
    const now = Date.now();
    userPosts.forEach(p => { if(p.status === 'running' && p.expiresAt <= now) p.status = 'expired'; });
    const totalPosts = userPosts.length;
    const activePosts = userPosts.filter(p => p.status === 'running').length;
    const totalViews = userPosts.reduce((s,p) => s + (p.views||0), 0);
    const totalSaves = userPosts.filter(p => isSaved('u'+p.id)).length;
    const totalOffers = userPosts.reduce((s,p) => s + ((p.priceRequests && p.priceRequests.length) || 0), 0);
    const totalMessages = [...sellerThreads.values()].filter(t => t.messages.length > 0).length;
    const featuredCount = userPosts.filter(p => p.featured).length;
    const stats = [
      {label:'Total Posts', val: toBn(totalPosts), icon:'🗂️', key:'totalPosts'},
      {label:'Active Posts', val: toBn(activePosts), icon:'📊', key:'activePosts'},
      {label:'Views', val: toBn(totalViews), icon:'👀', key:'views'},
      {label:'Saves', val: toBn(totalSaves), icon:'🔖', key:'saves'},
      {label:'Offers', val: toBn(totalOffers), icon:'🔻', key:'offers'},
      {label:'Messages', val: toBn(totalMessages), icon:'💬', key:'messages'},
      {label:'Earnings', val: '৳' + toBn(0), icon:'💵', key:null},
      {label:'Wallet', val: '৳' + toBn(addedMoney), icon:'💰', key:null},
      {label:'Points', val: toBn(basePoints), icon:'🪙', key:null},
      {label:'Featured Posts', val: toBn(featuredCount), icon:'⭐', key:'featured'},
    ];
    el.innerHTML = stats.map(s => \`
      <div class="sdash-card\${s.key ? '' : ''}\${activeSdashKey && s.key === activeSdashKey ? ' active' : ''}" \${s.key ? \`data-key="\${s.key}"\` : ''}>
        <div style="font-size:22px;">\${s.icon}</div>
        <div class="sdash-val">\${s.val}</div>
        <div class="sdash-label">\${s.label}</div>
      </div>\`).join('');
    el.querySelectorAll('.sdash-card[data-key]').forEach(card => {
      card.addEventListener('click', () => renderSellerDashDetail(card.dataset.key));
    });
    if(activeSdashKey) renderSellerDashDetail(activeSdashKey);
  }

  const sdashDetailTitles = {
    totalPosts:'🗂️ সব পোস্ট', activePosts:'📊 চলমান পোস্ট', views:'👀 কোন পোস্টে কত ভিউ',
    saves:'🔖 কোন পোস্ট সেভ হয়েছে', offers:'🔻 কোন পণ্যে অফার এসেছে', messages:'💬 বায়ার-সেলার মেসেজ বক্স',
    featured:'⭐ কোন পোস্ট ফিচারড আছে',
  };
  function sdashPostThumb(p){
    return (p.images && p.images[0]) ? \`<img src="\${p.images[0]}">\` : (catIcons[p.category] || '📦');
  }
  function sdashOpenPost(p){
    const item = findAnyProduct('u'+p.id);
    if(!item){ showToast('এই পোস্টটি এখন চালু (running) না থাকায় প্রিভিউ দেখানো যাচ্ছে না।'); return; }
    postAdOverlay.classList.remove('show');
    openModal(item);
  }
  function renderSellerDashDetail(key){
    activeSdashKey = key;
    document.querySelectorAll('#sellerDashGrid .sdash-card').forEach(c => c.classList.toggle('active', c.dataset.key === key));
    const el = document.getElementById('sellerDashDetail');
    const title = sdashDetailTitles[key] || '';
    let rows = '';

    if(key === 'messages'){
      const threads = [...sellerThreads.values()].filter(t => t.messages.length > 0);
      if(threads.length === 0){
        rows = '<div class="rp-empty">💬 এখনো কোনো ক্রেতা মেসেজ পাঠাননি।</div>';
      } else {
        rows = threads.map(t => {
          const last = t.messages[t.messages.length - 1];
          const preview = last.type === 'product' ? ('🛍️ ' + last.product.name + ' নিয়ে কথা শুরু হয়েছে') : last.text;
          return \`
            <div class="sdash-detail-row">
              <div class="sdr-thumb">\${t.seller.avatarEmoji || '🧑'}</div>
              <div class="sdr-body">
                <div class="sdr-title">\${t.seller.name}</div>
                <div class="sdr-sub">\${preview}</div>
              </div>
              <button type="button" class="sdr-open" data-sid="\${t.seller.id}">চ্যাট খুলুন</button>
            </div>\`;
        }).join('');
      }
      el.innerHTML = \`
        <div class="sdash-detail-head"><h4>\${title}</h4><button type="button" class="sdash-detail-close" id="sdashDetailClose">✕ বন্ধ করুন</button></div>
        \${rows}\`;
      el.querySelectorAll('.sdr-open[data-sid]').forEach(btn => {
        btn.addEventListener('click', () => {
          const t = [...sellerThreads.values()].find(x => String(x.seller.id) === btn.dataset.sid);
          if(t){ postAdOverlay.classList.remove('show'); openChat(t.seller); }
        });
      });
    } else {
      let posts = userPosts.slice();
      if(key === 'activePosts') posts = posts.filter(p => p.status === 'running');
      if(key === 'saves') posts = posts.filter(p => isSaved('u'+p.id));
      if(key === 'offers') posts = posts.filter(p => p.priceRequests && p.priceRequests.length > 0);
      if(key === 'featured') posts = posts.filter(p => p.featured);
      if(key === 'views') posts = posts.slice().sort((a,b) => (b.views||0) - (a.views||0));

      if(posts.length === 0){
        const emptyMsgs = {
          totalPosts:'🗂️ এখনো কোনো পোস্ট করেননি।', activePosts:'📊 এই মুহূর্তে কোনো পোস্ট চালু নেই।',
          views:'👀 এখনো কোনো ভিউ পড়েনি।', saves:'🔖 এখনো কোনো পোস্ট সেভ হয়নি।',
          offers:'🔻 এখনো কোনো পণ্যে অফার আসেনি।', featured:'⭐ এখনো কোনো পোস্ট ফিচারড করা হয়নি।',
        };
        rows = \`<div class="rp-empty">\${emptyMsgs[key] || 'কোনো তথ্য নেই।'}</div>\`;
      } else {
        rows = posts.map(p => {
          let metric = '';
          if(key === 'views') metric = \`👀 \${toBn(p.views||0)}\`;
          else if(key === 'offers') metric = \`🔻 \${toBn(p.priceRequests.length)} অফার\`;
          else if(key === 'saves') metric = '🔖 সেভ হয়েছে';
          else if(key === 'featured') metric = '⭐ ফিচারড';
          else metric = p.status === 'running' ? '🟢 চলমান' : (p.status === 'expired' ? '🔴 মেয়াদ শেষ' : '⏳ রিভিউ চলছে');
          return \`
            <div class="sdash-detail-row">
              <div class="sdr-thumb">\${sdashPostThumb(p)}</div>
              <div class="sdr-body">
                <div class="sdr-title">\${p.title}</div>
                <div class="sdr-sub">৳\${toBn(p.offerPrice || p.price)}</div>
              </div>
              <div class="sdr-metric">\${metric}</div>
              <button type="button" class="sdr-open" data-pid="\${p.id}">দেখুন</button>
            </div>\`;
        }).join('');
      }
      el.innerHTML = \`
        <div class="sdash-detail-head"><h4>\${title}</h4><button type="button" class="sdash-detail-close" id="sdashDetailClose">✕ বন্ধ করুন</button></div>
        \${rows}\`;
      el.querySelectorAll('.sdr-open[data-pid]').forEach(btn => {
        btn.addEventListener('click', () => {
          const p = userPosts.find(x => String(x.id) === btn.dataset.pid);
          if(p) sdashOpenPost(p);
        });
      });
    }
    const closeBtn = document.getElementById('sdashDetailClose');
    if(closeBtn) closeBtn.addEventListener('click', () => {
      activeSdashKey = null;
      document.getElementById('sellerDashDetail').innerHTML = '';
      document.querySelectorAll('#sellerDashGrid .sdash-card').forEach(c => c.classList.remove('active'));
    });
  }

  // ---------- Viewer list (viewed but didn't order) -> Excel/CSV export, premium-gated ----------
  const demoViewerNames = ['রাফি ইসলাম','সাদিয়া আক্তার','তানভীর আহমেদ','মিম হাসান','ফাহাদ হোসেন','নুসরাত জাহান','ইমরান খান','সুমাইয়া বেগম','আরাফাত হোসেন','তাসনিম রহমান'];
  function buildDemoViewers(){
    // demo data simulating "viewed the product but never placed an order" — in a real backend this would come from view-tracking logs
    const products = userPosts.length ? userPosts : [{ title:'নমুনা পণ্য', id:'demo' }];
    const rows = [];
    demoViewerNames.forEach((name, i) => {
      const p = products[i % products.length];
      const daysAgo = i * 2 + 1;
      rows.push({
        name,
        email: name.split(' ')[0].toLowerCase().replace(/[^a-z]/g,'') + (i+1) + '@example.com',
        phone: '01' + (7 + (i % 3)) + String(10000000 + i * 137).slice(0,8),
        product: p.title || p.name || 'পণ্য',
        viewedAt: Date.now() - daysAgo * 24*60*60*1000,
      });
    });
    return rows;
  }
  function renderViewersTab(){
    document.getElementById('viewersPremiumGate').style.display = sellerIsPremium ? 'none' : '';
    document.getElementById('viewersExportBox').style.display = sellerIsPremium ? '' : 'none';
    if(sellerIsPremium){
      const today = new Date().toISOString().slice(0,10);
      const fromEl = document.getElementById('vwFromDate');
      const toEl = document.getElementById('vwToDate');
      if(!fromEl.value) fromEl.value = new Date(Date.now() - 30*24*60*60*1000).toISOString().slice(0,10);
      if(!toEl.value) toEl.value = today;
      enhanceDateInput(fromEl); enhanceDateInput(toEl);
    }
  }
  // যেকোনো তারিখ ইনপুটকে "যেকোনো জায়গায় ক্লিক করলেই ক্যালেন্ডার খুলবে" করে দেয় — নতুন করে টাইপ করা লাগবে না
  function enhanceDateInput(el){
    if(!el || el.dataset.enhanced) return;
    el.dataset.enhanced = '1';
    el.toggleAttribute('data-has-val', !!el.value);
    el.addEventListener('input', () => el.toggleAttribute('data-has-val', !!el.value));
    el.addEventListener('click', () => { try{ el.showPicker && el.showPicker(); }catch(err){} });
  }
  document.getElementById('goPremiumBtn').addEventListener('click', () => document.getElementById('premiumOverlay').classList.add('show'));
  document.getElementById('closePremium').addEventListener('click', () => document.getElementById('premiumOverlay').classList.remove('show'));
  document.getElementById('premiumOverlay').addEventListener('click', (e) => { if(e.target === document.getElementById('premiumOverlay')) document.getElementById('premiumOverlay').classList.remove('show'); });
  document.querySelectorAll('.premium-plan button[data-plan]').forEach(btn => {
    btn.addEventListener('click', () => {
      sellerIsPremium = true;
      document.getElementById('premiumOverlay').classList.remove('show');
      showToast('⭐ অভিনন্দন! আপনি এখন প্রিমিয়াম সদস্য — এখন ভিউয়ার লিস্ট এক্সেল ডাউনলোড করতে পারবেন।');
      renderViewersTab();
      switchPostTab('viewers');
    });
  });
  document.getElementById('vwExportBtn').addEventListener('click', () => {
    if(!sellerIsPremium){ document.getElementById('premiumOverlay').classList.add('show'); return; }
    const fromVal = document.getElementById('vwFromDate').value;
    const toVal = document.getElementById('vwToDate').value;
    if(!fromVal || !toVal){ alert('শুরু ও শেষের তারিখ দিন।'); return; }
    const fromTs = new Date(fromVal + 'T00:00:00').getTime();
    const toTs = new Date(toVal + 'T23:59:59').getTime();
    if(fromTs > toTs){ alert('শুরুর তারিখ শেষের তারিখের আগে হতে হবে।'); return; }
    const rows = buildDemoViewers().filter(r => r.viewedAt >= fromTs && r.viewedAt <= toTs);
    if(rows.length === 0){ showToast('এই সময়সীমার মধ্যে কোনো ভিউয়ার পাওয়া যায়নি।'); document.getElementById('viewersPreview').innerHTML = ''; return; }

    // build CSV (opens correctly in Excel / Google Sheets)
    const header = ['নাম (Name)','ইমেইল (Email)','মোবাইল নম্বর (Phone)','পণ্য (Product)','দেখার তারিখ (Viewed Date)'];
    const csvRows = rows.map(r => [r.name, r.email, r.phone, r.product, new Date(r.viewedAt).toLocaleDateString('bn-BD')]);
    const csv = '\uFEFF' + [header, ...csvRows].map(row => row.map(cell => \`"\${String(cell).replace(/"/g,'""')}"\`).join(',')).join('\\r\\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = \`viewer-list-\${fromVal}-to-\${toVal}.csv\`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    document.getElementById('viewersPreview').innerHTML = \`
      <div>✅ \${toBn(rows.length)} জন ভিউয়ারের তালিকা ডাউনলোড হয়েছে। নিচে একটি প্রিভিউ দেখানো হলো:</div>
      <table>
        <tr><th>নাম</th><th>ইমেইল</th><th>ফোন</th><th>পণ্য</th><th>তারিখ</th></tr>
        \${csvRows.slice(0,5).map(r => \`<tr>\${r.map(c => \`<td>\${c}</td>\`).join('')}</tr>\`).join('')}
      </table>\`;
    showToast('⬇️ এক্সেল (CSV) ফাইল ডাউনলোড শুরু হয়েছে।');
  });

  // ---------- Digital Deal Receipt ----------
  let dealIdCounter = 1;
  function generateDealReceipt({ sellerName, buyerName, productName, price, contact, status }){
    const receipt = {
      id: 'DEAL-' + String(Date.now()).slice(-8) + '-' + (dealIdCounter++),
      sellerName, buyerName, productName, price, contact, status: status || 'সম্পন্ন',
      date: new Date().toLocaleString('bn-BD'),
    };
    dealReceipts.push(receipt);
    showReceipt(receipt);
    return receipt;
  }
  function showReceipt(receipt){
    const box = document.getElementById('receiptBox');
    box.innerHTML = \`
      <h3>🧾 Digital Deal Receipt</h3>
      <div class="receipt-id">Order/Deal ID: \${receipt.id}</div>
      <div class="receipt-row"><span>Seller</span><span>\${receipt.sellerName}</span></div>
      <div class="receipt-row"><span>Buyer</span><span>\${receipt.buyerName}</span></div>
      <div class="receipt-row"><span>Product</span><span>\${receipt.productName}</span></div>
      <div class="receipt-row"><span>Agreed Price</span><span>৳\${toBn(receipt.price)}</span></div>
      <div class="receipt-row"><span>Date</span><span>\${receipt.date}</span></div>
      <div class="receipt-row"><span>Contact</span><span>\${receipt.contact}</span></div>
      <div class="receipt-status">✅ Status: \${receipt.status}</div>
    \`;
    document.getElementById('receiptOverlay').classList.add('show');
  }
  document.getElementById('closeReceipt').addEventListener('click', () => document.getElementById('receiptOverlay').classList.remove('show'));
  document.getElementById('receiptOverlay').addEventListener('click', (e) => { if(e.target === document.getElementById('receiptOverlay')) document.getElementById('receiptOverlay').classList.remove('show'); });

  function respondToOffer(postId, reqId, status){
    const p = userPosts.find(x => String(x.id) === String(postId));
    if(!p) return;
    const r = p.priceRequests.find(x => x.id === reqId);
    if(!r) return;
    r.status = status;
    if(status === 'accepted'){
      showToast('🔔 ' + r.buyerName + ' কে নোটিফিকেশনে জানানো হয়েছে — আপনি তার ৳' + toBn(r.price) + ' প্রস্তাবে রাজি হয়েছেন।');
      generateDealReceipt({
        sellerName: (p.seller && p.seller.name) || currentUser.name, buyerName: r.buyerName,
        productName: p.title, price: r.price, contact: r.buyerPhone || r.buyerWhatsapp || '—', status: 'মূল্য সম্মত হয়েছে',
      });
    } else {
      showToast('🔔 ' + r.buyerName + ' কে নোটিফিকেশনে জানানো হয়েছে — "' + p.title + '" এর জন্য তার ৳' + toBn(r.price) + ' প্রস্তাব বাতিল করা হয়েছে।');
    }
    renderOffersList();
  }

  // ---------- price-reduction request (offers) tab ----------
  function renderOffersList(){
    const el = document.getElementById('offersList');
    if(!el) return;
    const now = Date.now();
    userPosts.forEach(p => { if(p.status === 'running' && p.expiresAt <= now) p.status = 'expired'; });
    const rows = [];
    userPosts.filter(p => p.negotiable && p.priceRequests && p.priceRequests.length).forEach(p => {
      [...p.priceRequests].forEach(r => rows.push({ post: p, req: r }));
    });
    rows.sort((a, b) => b.req.createdAt - a.req.createdAt);
    if(rows.length === 0){
      el.innerHTML = '<div class="rp-empty">🔻 এখনো কোনো দাম কমানোর অনুরোধ আসেনি। "দাম কমানোর সুযোগ" চালু রাখা পোস্টে ক্রেতারা অনুরোধ পাঠালে সেগুলো এখানে দেখাবে।</div>';
      return;
    }
    el.innerHTML = rows.map(({ post, req }) => {
      const thumb = (post.images && post.images[0]) ? \`<img src="\${post.images[0]}">\` : (catIcons[post.category] || '📦');
      let actionHtml = '';
      if(req.status === 'pending'){
        actionHtml = \`<div class="offer-actions">
            <button type="button" class="offer-accept-btn" data-post="\${post.id}" data-req="\${req.id}" title="গ্রহণ করুন">✓</button>
            <button type="button" class="offer-cross-btn" data-post="\${post.id}" data-req="\${req.id}" title="বাতিল করুন">✕</button>
          </div>\`;
      } else if(req.status === 'accepted'){
        const phone = req.buyerPhone || '';
        const wa = req.buyerWhatsapp || req.buyerPhone || '';
        actionHtml = \`<div class="offer-accepted-block">
            <span class="offer-status-tag ok">✅ গ্রহণ করা হয়েছে</span>
            <div class="offer-contact">
              \${phone ? \`<span class="offer-contact-number">📱 \${maskPhone(phone)}</span>\` : ''}
              <div class="offer-contact-btns">
                \${phone ? \`<a class="offer-action-btn call" href="tel:+\${toIntlPhone(phone)}" title="কল করুন">📞 কল করুন</a>\` : ''}
                \${wa ? \`<a class="offer-action-btn msg" href="https://wa.me/\${toIntlPhone(wa)}" target="_blank" rel="noopener" title="হোয়াটসঅ্যাপে মেসেজ করুন">💬 মেসেজ করুন</a>\` : ''}
              </div>
            </div>
          </div>\`;
      } else {
        actionHtml = \`<span class="offer-status-tag no">✕ বাতিল করা হয়েছে</span>\`;
      }
      return \`<div class="offer-card \${req.status}">
        <div class="rp-thumb">\${thumb}</div>
        <div class="offer-main">
          <div class="offer-post-title">\${post.title}</div>
          <div class="offer-buyer">👤 \${req.buyerName} — <b>৳\${toBn(req.price)}</b> প্রস্তাব করেছেন</div>
        </div>
        \${actionHtml}
      </div>\`;
    }).join('');

    el.querySelectorAll('.offer-accept-btn').forEach(btn => btn.addEventListener('click', () => respondToOffer(btn.dataset.post, btn.dataset.req, 'accepted')));
    el.querySelectorAll('.offer-cross-btn').forEach(btn => btn.addEventListener('click', () => respondToOffer(btn.dataset.post, btn.dataset.req, 'declined')));
  }

  function toIntlPhone(num){
    // ফোন নম্বরকে আন্তর্জাতিক ফরম্যাটে (৮৮০...) রূপান্তর করে, tel:/wa.me লিংকে ব্যবহারের জন্য
    let n = String(num || '').replace(/[^0-9]/g, '');
    if(n.startsWith('0')) n = '880' + n.slice(1);
    return n;
  }

  function renderExpiredPosts(){
    const el = document.getElementById('expiredPostsList');
    const now = Date.now();
    userPosts.forEach(p => { if(p.status === 'running' && p.expiresAt <= now) p.status = 'expired'; });
    const expired = userPosts.filter(p => p.status === 'expired');
    if(expired.length === 0){ el.innerHTML = '<div class="rp-empty">🎉 মেয়াদ শেষ হওয়া কোনো পোস্ট নেই।</div>'; return; }
    el.innerHTML = '';
    expired.forEach(p => {
      const card = document.createElement('div');
      card.className = 'exp-card';
      card.innerHTML = \`
        <div class="exp-top">
          <div class="exp-title">\${catIcons[p.category]} \${p.title}</div>
          <span class="exp-expired-tag">মেয়াদ শেষ হয়েছে</span>
        </div>
        <div class="renew-row">
          <input type="text" inputmode="numeric" placeholder="কত টাকা দিয়ে রিনিউ করবেন? (যেমন: ৫০)" data-id="\${p.id}" class="renew-input">
          <button class="renew-btn" data-id="\${p.id}">🔁 রিনিউ করুন</button>
        </div>
        <div class="renew-est" id="renewEst-\${p.id}">১০ টাকায় আনুমানিক ১০০০ ভিজিটর দেখাবে — উপরে পরিমাণ লিখুন।</div>
      \`;
      el.appendChild(card);

      const input = card.querySelector('.renew-input');
      input.addEventListener('input', () => {
        let digits = input.value.replace(/[^0-9]/g,'');
        input.value = digits ? Number(digits).toLocaleString('en-US') : '';
        const amt = Number(digits || 0);
        const visitors = Math.round((amt/10)*1000);
        document.getElementById('renewEst-'+p.id).innerHTML = amt > 0
          ? \`আনুমানিক ভিজিটর দেখাবে: <b>\${visitors.toLocaleString('en-US')}</b> জন (রুফ হিসাব)\`
          : '১০ টাকায় আনুমানিক ১০০০ ভিজিটর দেখাবে — উপরে পরিমাণ লিখুন।';
      });

      card.querySelector('.renew-btn').addEventListener('click', () => {
        const digits = input.value.replace(/[^0-9]/g,'');
        const amt = Number(digits || 0);
        if(!amt){ alert('কত টাকা দিয়ে রিনিউ করবেন তা লিখুন।'); return; }
        if(addedMoney < amt){ alert('পর্যাপ্ত ব্যালেন্স নেই। আগে টাকা যোগ করুন।'); return; }
        addedMoney -= amt;
        renderBalance();
        p.status = 'running';
        p.expiresAt = Date.now() + 7*24*60*60*1000;
        showToast('✅ পেমেন্ট সম্পন্ন হয়েছে — পোস্টটি নবায়ন (renew) হয়েছে এবং আবার সাইটে দেখাবে।');
        renderExpiredPosts();
        renderRunningPosts();
        syncUserPostsToCatalog();
      });
    });
  }

  function renderAdminReviewList(){
    const el = document.getElementById('adminReviewList');
    const now = Date.now();
    userPosts.forEach(p => { if(p.status === 'running' && p.expiresAt <= now) p.status = 'expired'; });
    if(userPosts.length === 0){ el.innerHTML = '<div class="rp-empty">🗂️ এখনো কোনো পোস্ট নেই। "নতুন পোস্ট" থেকে একটি পোস্ট করুন।</div>'; return; }
    const dateFmt = (ts) => new Date(ts).toLocaleDateString('bn-BD', { day:'numeric', month:'short', year:'numeric' });
    el.innerHTML = '';
    [...userPosts].sort((a,b) => b.createdAt - a.createdAt).forEach(p => {
      const runningDays = Math.min(p.durationDays || 7, Math.floor((Math.min(now, p.expiresAt) - p.createdAt) / 86400000));
      const isEnded = p.status === 'expired';
      const statusTag = p.reviewStatus === 'pending'
        ? '<span class="adm-tag pending">⏳ রিভিউ চলছে</span>'
        : p.reviewStatus === 'approved'
          ? '<span class="adm-tag approved">✅ অনুমোদিত</span>'
          : '<span class="adm-tag declined">❌ গ্রহণ করা হয়নি</span>';
      const card = document.createElement('div');
      card.className = 'adm-card' + (p.reviewStatus === 'declined' ? ' declined' : '');
      card.innerHTML = \`
        <div class="adm-top">
          <div class="adm-title">\${catIcons[p.category] || '🧩'} \${p.title}</div>
          \${statusTag}
        </div>
        \${p.reviewStatus === 'declined' ? \`<div class="adm-reason-box">কেন গ্রহণ করা হয়নি: \${p.reviewNote}</div>\` : ''}
        <div class="adm-meta">
          <span>📅 পোস্ট করেছেন: <b>\${dateFmt(p.createdAt)}</b></span>
          <span>⏱️ চালিয়েছেন: <b>\${toBn(runningDays)} দিন</b></span>
          <span>\${isEnded ? '🔴 পোস্টের মেয়াদ শেষ হয়ে গেছে, নবায়ন করেননি' : '🟢 পোস্টটি এখনো চলমান আছে'}</span>
        </div>
      \`;
      el.appendChild(card);
    });
  }

  // live countdown tick
  setInterval(() => {
    document.querySelectorAll('.rp-countdown').forEach(elm => {
      const exp = parseInt(elm.dataset.exp, 10);
      const remain = exp - Date.now();
      elm.textContent = fmtCountdown(remain);
      elm.classList.toggle('ok', remain > 24*60*60*1000);
      if(remain <= 0){ renderRunningPosts(); renderExpiredPosts(); }
    });
    // "দাম কমেছে" ফিডে সময় কতক্ষণ আগে হয়েছে সেটা লাইভ আপডেট হয়
    document.querySelectorAll('.drop-time-ago').forEach(elm => {
      const ts = parseInt(elm.dataset.ts, 10);
      if(ts) elm.textContent = timeAgoBn(ts);
    });
    // simulate slow-growing stats for demo purposes
    userPosts.forEach(p => {
      if(p.status === 'running' && Math.random() < 0.3){ p.views++; if(Math.random()<0.4) p.clicks++; if(Math.random()<0.2) p.phoneViews++; }
    });
  }, 4000);

  // ---- push user posts into the main catalog / product grid, grouped by their real category ----
  function catLabelFromKey(key){
    const found = postCategories.find(c => c.key === key);
    return found ? found.label : 'অন্যান্য';
  }
  function syncUserPostsToCatalog(){
    catalog = catalog.filter(g => !g.isUserPostGroup);
    const running = userPosts.filter(p => p.status === 'running');
    const byLabel = {};
    running.forEach(p => {
      const label = catLabelFromKey(p.category);
      if(!byLabel[label]) byLabel[label] = [];
      byLabel[label].push({
        id: 'u'+p.id, postId: p.id, isUserPost:true, icon: catIcons[p.category], image: p.images[0] || null,
        name: p.title, extra: 0, price: p.price, priceOverride: p.offerPrice || p.price,
        offerReason: p.offerPrice ? p.offerReason : null, negotiable: !!p.negotiable,
        size: (p.dyn.dSize || p.dyn.shSize || p.dyn.gSize || p.dyn.bkSize || p.dyn.bgSize || '-'),
        usage: (p.dyn.gPurpose || p.dyn.bkPurpose || p.condition),
        condition: p.condition, quality: p.quality,
        stock: (p.dyn.gStock || p.dyn.bkStock || p.dyn.stStock || p.dyn.bgStock || p.dyn.wStock || '-'),
        quantity: (p.dyn.stQuantity || p.dyn.bgQuantity || '-'),
        desc: p.details || '-', views:[catIcons[p.category]], videoUrl: p.videoUrl || null, category: label, seller: p.seller || currentUser,
        location: p.location || null,
      });
    });
    Object.keys(byLabel).forEach(label => {
      catalog.push({ category: label, items: byLabel[label], isUserPostGroup: true });
    });
    rebuildCategoryMenu();
    renderCatalog();
  }
  function rebuildCategoryMenu(){
    catMenu.innerHTML = '';
    const cats = ["সব", ...catalog.map(c => c.category)];
    cats.forEach(cat => {
      const b = document.createElement('button');
      b.className = 'cat-btn' + (cat === activeCategory ? ' active' : '');
      b.textContent = cat;
      b.addEventListener('click', () => { activeCategory = cat; refreshCatMenu(); renderCatalog(); });
      catMenu.appendChild(b);
    });
    buildYbCatDropdown();
    buildYbCatSelect();
    renderBrowseCatGrid();
  }

  // ---------- seed a little demo data so the dashboard isn't empty on first open ----------
  function seedDashboardDemoData(){
    const demoProduct = allProducts[0];
    if(demoProduct) viewedProductIds.push(String(demoProduct.id));
    myOrders.push({
      id: 'ORD-' + (orderIdCounter++),
      date: new Date(Date.now() - 6*24*60*60*1000).toLocaleDateString('bn-BD'),
      timestamp: Date.now() - 6*24*60*60*1000,
      seller: officialSeller, items: demoProduct ? [{ id: demoProduct.id, name: demoProduct.name }] : [{ id: null, name: 'ইয়ারফোন' }],
      total: demoProduct ? demoProduct.extra : 25,
      payType: 'cod', paidNow: 0, dueOnDelivery: demoProduct ? demoProduct.extra : 25,
      status: 'ডেলিভারি সম্পন্ন', isGift: false, giftRecipient: null,
      address: currentUser.address, courier: 'সুন্দরবন',
    });
    const thread = getOrCreateThread(officialSeller);
    thread.messages.push(
      {from:'buyer', text:'ভাই, ডেলিভারি কবে পাব?', time:'১১:০২'},
      {from:'seller', text:'আসসালামু আলাইকুম, আগামীকালের মধ্যে ডেলিভারি হয়ে যাবে ইনশাআল্লাহ।', time:'১১:০৫'},
    );
  }

  // ---------- init ----------
  refreshCatMenu();
  renderCatalog();
  renderCartBadge();
  renderDrawer();
  renderBalance();
  renderPointsWidget();
  renderSellerModeUI();
  renderFeaturePayUI();
  seedDashboardDemoData();
</script>
<script>
  // ---------------- Auto-sliding "সাম্প্রতিক পোস্ট" strip ----------------
  (function(){
    const strip = document.getElementById('bentoGrid');
    if(!strip) return;
    let dir = 1;
    setInterval(() => {
      if(!strip.isConnected) return;
      const max = strip.scrollWidth - strip.clientWidth;
      if(max <= 0) return;
      if(strip.scrollLeft >= max - 2) dir = -1;
      if(strip.scrollLeft <= 2) dir = 1;
      strip.scrollLeft += dir * 150;
    }, 2600);
    let pauseTimer = null;
    strip.addEventListener('mouseenter', () => { });
  })();

  // ---------------- Auto-sliding "ফিচার্ড পণ্য" carousel ----------------
  (function(){
    const track = document.getElementById('featCarouselTrack');
    const dotsWrap = document.getElementById('featCarouselDots');
    if(!track || typeof allProducts === 'undefined' || typeof buildCard !== 'function') return;

    const items = allProducts.slice(0, 8);
    items.forEach(item => track.appendChild(buildCard(item)));

    function visibleCount(){
      const w = window.innerWidth;
      if(w <= 520) return 1;
      if(w <= 900) return 2;
      return 4;
    }
    let page = 0;
    let pageCount = Math.max(1, Math.ceil(items.length / visibleCount()));

    function buildDots(){
      dotsWrap.innerHTML = '';
      pageCount = Math.max(1, Math.ceil(items.length / visibleCount()));
      for(let i = 0; i < pageCount; i++){
        const d = document.createElement('span');
        if(i === page) d.className = 'on';
        d.addEventListener('click', () => { page = i; renderPos(); });
        dotsWrap.appendChild(d);
      }
    }
    function renderPos(){
      if(page >= pageCount) page = 0;
      const cardW = track.children[0] ? track.children[0].getBoundingClientRect().width + 14 : 0;
      track.style.transform = \`translateX(\${-page * cardW * visibleCount()}px)\`;
      [...dotsWrap.children].forEach((d,i) => d.className = i === page ? 'on' : '');
    }
    buildDots();
    renderPos();
    window.addEventListener('resize', () => { buildDots(); renderPos(); });


  }

  function renderAdminReviewList(){
    const el = document.getElementById('adminReviewList');
    const now = Date.now();
    userPosts.forEach(p => { if(p.status === 'running' && p.expiresAt <= now) p.status = 'expired'; });
    if(userPosts.length === 0){ el.innerHTML = '<div class="rp-empty">🗂️ এখনো কোনো পোস্ট নেই। "নতুন পোস্ট" থেকে একটি পোস্ট করুন।</div>'; return; }
    const dateFmt = (ts) => new Date(ts).toLocaleDateString('bn-BD', { day:'numeric', month:'short', year:'numeric' });
    el.innerHTML = '';
    [...userPosts].sort((a,b) => b.createdAt - a.createdAt).forEach(p => {
      const runningDays = Math.min(p.durationDays || 7, Math.floor((Math.min(now, p.expiresAt) - p.createdAt) / 86400000));
      const isEnded = p.status === 'expired';
      const statusTag = p.reviewStatus === 'pending'
        ? '<span class="adm-tag pending">⏳ রিভিউ চলছে</span>'
        : p.reviewStatus === 'approved'
          ? '<span class="adm-tag approved">✅ অনুমোদিত</span>'
          : '<span class="adm-tag declined">❌ গ্রহণ করা হয়নি</span>';
      const card = document.createElement('div');
      card.className = 'adm-card' + (p.reviewStatus === 'declined' ? ' declined' : '');
      card.innerHTML = \`
        <div class="adm-top">
          <div class="adm-title">\${catIcons[p.category] || '🧩'} \${p.title}</div>
          \${statusTag}
        </div>
        \${p.reviewStatus === 'declined' ? \`<div class="adm-reason-box">কেন গ্রহণ করা হয়নি: \${p.reviewNote}</div>\` : ''}
        <div class="adm-meta">
          <span>📅 পোস্ট করেছেন: <b>\${dateFmt(p.createdAt)}</b></span>
          <span>⏱️ চালিয়েছেন: <b>\${toBn(runningDays)} দিন</b></span>
          <span>\${isEnded ? '🔴 পোস্টের মেয়াদ শেষ হয়ে গেছে, নবায়ন করেননি' : '🟢 পোস্টটি এখনো চলমান আছে'}</span>
        </div>
      \`;
      el.appendChild(card);
    });
  }

  // live countdown tick
  setInterval(() => {
    document.querySelectorAll('.rp-countdown').forEach(elm => {
      const exp = parseInt(elm.dataset.exp, 10);
      const remain = exp - Date.now();
      elm.textContent = fmtCountdown(remain);
      elm.classList.toggle('ok', remain > 24*60*60*1000);
      if(remain <= 0){ renderRunningPosts(); renderExpiredPosts(); }
    });
    // "দাম কমেছে" ফিডে সময় কতক্ষণ আগে হয়েছে সেটা লাইভ আপডেট হয়
    document.querySelectorAll('.drop-time-ago').forEach(elm => {
      const ts = parseInt(elm.dataset.ts, 10);
      if(ts) elm.textContent = timeAgoBn(ts);
    });
    // simulate slow-growing stats for demo purposes
    userPosts.forEach(p => {
      if(p.status === 'running' && Math.random() < 0.3){ p.views++; if(Math.random()<0.4) p.clicks++; if(Math.random()<0.2) p.phoneViews++; }
    });
  }, 4000);

  // ---- push user posts into the main catalog / product grid, grouped by their real category ----
  function catLabelFromKey(key){
    const found = postCategories.find(c => c.key === key);
    return found ? found.label : 'অন্যান্য';
  }
  function syncUserPostsToCatalog(){
    catalog = catalog.filter(g => !g.isUserPostGroup);
    const running = userPosts.filter(p => p.status === 'running');
    const byLabel = {};
    running.forEach(p => {
      const label = catLabelFromKey(p.category);
      if(!byLabel[label]) byLabel[label] = [];
      byLabel[label].push({
        id: 'u'+p.id, postId: p.id, isUserPost:true, icon: catIcons[p.category], image: p.images[0] || null,
        name: p.title, extra: 0, price: p.price, priceOverride: p.offerPrice || p.price,
        offerReason: p.offerPrice ? p.offerReason : null, negotiable: !!p.negotiable,
        size: (p.dyn.dSize || p.dyn.shSize || p.dyn.gSize || p.dyn.bkSize || p.dyn.bgSize || '-'),
        usage: (p.dyn.gPurpose || p.dyn.bkPurpose || p.condition),
        condition: p.condition, quality: p.quality,
        stock: (p.dyn.gStock || p.dyn.bkStock || p.dyn.stStock || p.dyn.bgStock || p.dyn.wStock || '-'),
        quantity: (p.dyn.stQuantity || p.dyn.bgQuantity || '-'),
        desc: p.details || '-', views:[catIcons[p.category]], videoUrl: p.videoUrl || null, category: label, seller: p.seller || currentUser,
        location: p.location || null,
      });
    });
    Object.keys(byLabel).forEach(label => {
      catalog.push({ category: label, items: byLabel[label], isUserPostGroup: true });
    });
    rebuildCategoryMenu();
    renderCatalog();
  }
  function rebuildCategoryMenu(){
    catMenu.innerHTML = '';
    const cats = ["সব", ...catalog.map(c => c.category)];
    cats.forEach(cat => {
      const b = document.createElement('button');
      b.className = 'cat-btn' + (cat === activeCategory ? ' active' : '');
      b.textContent = cat;
      b.addEventListener('click', () => { activeCategory = cat; refreshCatMenu(); renderCatalog(); });
      catMenu.appendChild(b);
    });
    buildYbCatDropdown();
    buildYbCatSelect();
    renderBrowseCatGrid();
  }

  // ---------- seed a little demo data so the dashboard isn't empty on first open ----------
  function seedDashboardDemoData(){
    const demoProduct = allProducts[0];
    if(demoProduct) viewedProductIds.push(String(demoProduct.id));
    myOrders.push({
      id: 'ORD-' + (orderIdCounter++),
      date: new Date(Date.now() - 6*24*60*60*1000).toLocaleDateString('bn-BD'),
      timestamp: Date.now() - 6*24*60*60*1000,
      seller: officialSeller, items: demoProduct ? [{ id: demoProduct.id, name: demoProduct.name }] : [{ id: null, name: 'ইয়ারফোন' }],
      total: demoProduct ? demoProduct.extra : 25,
      payType: 'cod', paidNow: 0, dueOnDelivery: demoProduct ? demoProduct.extra : 25,
      status: 'ডেলিভারি সম্পন্ন', isGift: false, giftRecipient: null,
      address: currentUser.address, courier: 'সুন্দরবন',
    });
    const thread = getOrCreateThread(officialSeller);
    thread.messages.push(
      {from:'buyer', text:'ভাই, ডেলিভারি কবে পাব?', time:'১১:০২'},
      {from:'seller', text:'আসসালামু আলাইকুম, আগামীকালের মধ্যে ডেলিভারি হয়ে যাবে ইনশাআল্লাহ।', time:'১১:০৫'},
    );
  }

  // ---------- init ----------
  refreshCatMenu();
  renderCatalog();
  renderCartBadge();
  renderDrawer();
  renderBalance();
  renderPointsWidget();
  renderSellerModeUI();
  renderFeaturePayUI();
  seedDashboardDemoData();
</script>
<script>
  // ---------------- Auto-sliding "সাম্প্রতিক পোস্ট" strip ----------------
  (function(){
    const strip = document.getElementById('bentoGrid');
    if(!strip) return;
    let dir = 1;
    setInterval(() => {
      if(!strip.isConnected) return;
      const max = strip.scrollWidth - strip.clientWidth;
      if(max <= 0) return;
      if(strip.scrollLeft >= max - 2) dir = -1;
      if(strip.scrollLeft <= 2) dir = 1;
      strip.scrollLeft += dir * 150;
    }, 2600);
    let pauseTimer = null;
    strip.addEventListener('mouseenter', () => { });
  })();

  // ---------------- Auto-sliding "ফিচার্ড পণ্য" carousel ----------------
  (function(){
    const track = document.getElementById('featCarouselTrack');
    const dotsWrap = document.getElementById('featCarouselDots');
    if(!track || typeof allProducts === 'undefined' || typeof buildCard !== 'function') return;

    const items = allProducts.slice(0, 8);
    items.forEach(item => track.appendChild(buildCard(item)));

    function visibleCount(){
      const w = window.innerWidth;
      if(w <= 520) return 1;
      if(w <= 900) return 2;
      return 4;
    }
    let page = 0;
    let pageCount = Math.max(1, Math.ceil(items.length / visibleCount()));

    function buildDots(){
      dotsWrap.innerHTML = '';
      pageCount = Math.max(1, Math.ceil(items.length / visibleCount()));
      for(let i = 0; i < pageCount; i++){
        const d = document.createElement('span');
        if(i === page) d.className = 'on';
        d.addEventListener('click', () => { page = i; renderPos(); });
        dotsWrap.appendChild(d);
      }
    }
    function renderPos(){
      if(page >= pageCount) page = 0;
      const cardW = track.children[0] ? track.children[0].getBoundingClientRect().width + 14 : 0;
      track.style.transform = \`translateX(\${-page * cardW * visibleCount()}px)\`;
      [...dotsWrap.children].forEach((d,i) => d.className = i === page ? 'on' : '');
    }
    buildDots();
    renderPos();
    window.addEventListener('resize', () => { buildDots(); renderPos(); });

    setInterval(() => {
      page = (page + 1) % pageCount;
      renderPos();
    }, 3800);
  })();
</script>
` }} />
      </main>
      <DashboardModal isOpen={isDashboardOpen} onClose={() => setIsDashboardOpen(false)} />
    </div>
  );
}
