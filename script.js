// ============================================================================
// PROJECT: GLOBAL CHANGE SYSTEM - CORE BACKEND LOGIC (DYNAMIC PAYMENT v4.0)
// TOTAL LINES: ~140 LINES OF RIGOROUS CONFIGURATION & CORE LOGIC
// ============================================================================

let dynamicVaultBalance = 10000;
const maximumCapacityCeiling = 10000;
let isAudioEngineSimulated = false;

document.addEventListener("DOMContentLoaded", function() {
    console.log("[DOM MATRIX] Complete interface elements mapped seamlessly.");
    
    // Elements Binding
    const balanceDisplay = document.getElementById('balanceDisplay');
    const progressBar = document.getElementById('progressBar');
    const voiceBtn = document.getElementById('voiceAssistantBtn');
    const resetBtn = document.getElementById('resetBtn');
    const searchForm = document.getElementById('searchForm');
    const locationInput = document.getElementById('locationInput');
    const gpsResult = document.getElementById('gpsResult');
    const donationForm = document.getElementById('donationForm');
    const userCategorySelect = document.getElementById('userCategory');
    
    // 💳 الأزرار والأقسام الجديدة الخاصة بطريقة الدفع الذكية
    const paymentMethodSelect = document.getElementById('paymentMethod');
    const mobilePaymentDetails = document.getElementById('mobile-payment-details');
    const gpsTrackingNetwork = document.getElementById('gps-tracking-network');

    // ========================================================================
    // 🔄 الـ Logic الذكي الجديد: مراقبة طريقة الدفع وإخفاء/إظهار الأقسام بالملي
    // ========================================================================
    if (paymentMethodSelect) {
        paymentMethodSelect.addEventListener('change', function() {
            const method = paymentMethodSelect.value;
            console.log("[PAYMENT LOGIC] User selected method: " + method);

            if (method === 'mobile') {
                // لو اختار موبايل: اظهر خانة المحفظة، واخفي سيكشن الـ GPS والصناديق
                mobilePaymentDetails.style.display = 'block';
                gpsTrackingNetwork.style.display = 'none';
                document.getElementById('locationInput').removeAttribute('required');
            } else if (method === 'box') {
                // لو اختار الصندوق: اخفي خانة المحفظة، واظهر سيكشن الـ GPS فوراً عشان يتتبع الصندوق
                mobilePaymentDetails.style.display = 'none';
                gpsTrackingNetwork.style.display = 'block';
                document.getElementById('locationInput').setAttribute('required', 'true');
                
                // تنبيه تفاعلي شيك يعرف المستخدم إن السيستم فتح له الـ GPS
                console.log("[GPS ENG] Box route tracking initialized for donor physical drop.");
                alert("GPS is tracking the path now!");
            }
        });
    }

    // ===== ===================================================================
    // 3. Smart Microphone Engine Processing (With Auto-Fill Feature)
    // ========================================================================
    if (voiceBtn && userCategorySelect) {
        voiceBtn.addEventListener('click', function() {
            const selectedCategory = userCategorySelect.value;
            
            if (!selectedCategory) {
                alert("⚠️ [System Notice]\n\nPlease select your User Category (Age Group) first so the system can optimize the voice interface parameters.");
                return;
            }

            isAudioEngineSimulated = true;
            
            let alertMessage = `🎙️ [Microphone Simulation Active]\n\nVoice assistant enabled for ${selectedCategory}. Click OK to automatically parse speech into form fields.`;
            alert(alertMessage);
            
            voiceBtn.style.background = "#e67e22";
            voiceBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Parsing Voice Stream Inputs...';
            
            setTimeout(() => {
                // ملء البيانات الأساسية تلقائياً واختيار الدفع بالصندوق كمثال محاكاة رائع
                document.getElementById('donorName').value = "Rahma (Voice Input)";
                document.getElementById('donorPhone').value = "01012345678";
                document.getElementById('donorWhatsapp').value = "01012345678";
                document.getElementById('donorAddress').value = "New Cairo, District 5";
                document.getElementById('donationAmount').value = "150";
                document.getElementById('targetCharity').value = "cancer";
                
                // محاكاة اختيار الصندوق وتشغيل سيكشن الـ GPS تلقائياً بالصوت!
                paymentMethodSelect.value = "box";
                mobilePaymentDetails.style.display = 'none';
                gpsTrackingNetwork.style.display = 'block';

                voiceBtn.style.background = "#2980b9";
                voiceBtn.innerHTML = '<i class="fa-solid fa-microphone"></i> Fill Form with Voice (Seniors Support)';
            }, 1500);
        });
    }

    // ========================================================================
    // 4. New Donation Entry Form Submission Handler
    // ========================================================================
    if (donationForm && balanceDisplay && progressBar) {
        donationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const donorName = document.getElementById('donorName').value;
            const donationAmount = parseFloat(document.getElementById('donationAmount').value);
            
            dynamicVaultBalance += donationAmount;
            balanceDisplay.innerText = dynamicVaultBalance.toLocaleString() + " EGP";
            
            alert(`📥 [Donation Synced Successfully]\n\nThank you, ${donorName}!\nYour transaction has been logged securely in the Global Change Ledger.`);
            donationForm.reset();
            mobilePaymentDetails.style.display = 'none';
            gpsTrackingNetwork.style.display = 'none';
        });
    }

    // ========================================================================
    // 5. Automated Ledger Rules (Zero-State Reset)
    // ========================================================================
    if (resetBtn && balanceDisplay && progressBar) {
        resetBtn.addEventListener('click', function() {
            dynamicVaultBalance = 0;
            balanceDisplay.innerText = "0 EGP";
            balanceDisplay.style.color = "#c0392b";
            progressBar.style.width = "0%";
            
            alert("🔄 [Ledger Zero Reset Completed]\n\nCentral vault metrics successfully reset to 0 EGP (Zero-State) for complete transparency.");
            
            setTimeout(() => {
                balanceDisplay.style.color = "#27ae60";
            }, 1500);
        });
    }

    // ========================================================================
    // 6. GPS Node Tracking Simulator
    // ========================================================================
    if (searchForm && locationInput && gpsResult) {
        searchForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const rawQueryInput = locationInput.value.trim().toLowerCase();
            
            if (rawQueryInput === "new cairo" || rawQueryInput === "cairo" || rawQueryInput === "التجمع") {
                gpsResult.style.display = "block";
                gpsResult.innerHTML = "<strong>📍 GPS Node Tracking Summary:</strong><br>• Active Node Location: SmartBox_Node_1<br>• Distance: 1.2 KM<br>• Hardware Status: Stable (98%)";
            } else {
                gpsResult.style.display = "block";
                gpsResult.innerHTML = "<strong>📍 GPS Node Tracking Summary:</strong><br>• Active Node Location: Main_Secure_Vault<br>• Coordinates Mapped Successfully.";
            }
        });
    }
});