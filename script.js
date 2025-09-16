document.addEventListener('DOMContentLoaded', () => {

    // A comprehensive list of emails across 5 levels of increasing difficulty
    const levels = [
        // Level 1: The Basics
        [
            { from: 'Ms.Anya@school.edu', subject: 'Class Project Reminder', body: 'Hello everyone, just a reminder that your science projects are due this Friday. Let me know if you have any questions!', isPhishing: false },
            { from: 'BankOfAnerica@secure-login.com', subject: 'URGENT SECURITY ALERT!!', body: 'We have detcted suspisious activity on your acount. Click this link IMEDIATELY to verify your identity.', isPhishing: true, reason: 'This is phishing! Look for spelling mistakes ("detcted", "suspisious", "acount") and urgent warnings. Also, check the sender address; a real bank\'s email would not be spelled "Anerica".' },
            { from: 'SoccerTeam@league.com', subject: 'Practice Today!', body: 'Practice is at 4 PM today at the main field. Please be on time and bring your water bottle. See you there!', isPhishing: false },
            { from: 'FreeGiftCards@super-prize.net', subject: 'You have been selected to WIN!', body: 'Congratulations! You have won a $500 gift card! To claim your prize, please provide your address and password.', isPhishing: true, reason: 'This is a phishing attempt. Real prizes don\'t ask for your password. If it sounds too good to be true, it usually is!' },
        ],
        // Level 2: Brand Impersonation
        [
            { from: 'Your Friend <friend@email.com>', subject: 'Funny Video!', body: 'You have to see this video, I was laughing so hard! Check it out!', isPhishing: false },
            { from: 'Netfl1x <info@member-update.com>', subject: 'Action Required: Your Subscription', body: 'We are having trouble with your billing information. Please update your payment details to keep your subscription active.', isPhishing: true, reason: 'Good eye! This is phishing. Scammers misspell brand names (Netfl1x) and use unofficial sender emails ("member-update.com") to trick you.' },
            { from: 'support@roblox.com', subject: 'Your password was changed', body: 'Hello! This is an alert that the password for your account has been successfully changed. If you did not make this change, please contact support.', isPhishing: false },
            { from: 'Amason Prime <orders@amason-ship.net>', subject: 'Your Order #987-123 Cannot Be Shipped', body: 'There is a problem with your shipping address. Click here to confirm your details or your order will be cancelled.', isPhishing: true, reason: 'Excellent! You spotted the fake. Misspelled names like "Amason" and sender addresses that don\'t match the official website are big red flags.' }
        ],
        // Level 3: Deceptive Links
        [
            { from: 'Uncle Bob <bob@family.net>', subject: 'Fishing trip pics', body: 'Hey champ! Here are those pictures from our fishing trip last weekend. Hope you like them!', isPhishing: false },
            { from: 'Dropbox <no-reply@dropbox-docs.com>', subject: 'You have a new shared file', body: `Someone has shared an important file with you named "Q3-Report.pdf". Click the link to view: <span class="link" onclick="event.stopPropagation()">View Document<span class="tooltip">http://hacked-site.ru/login</span></span>`, isPhishing: true, reason: 'Great job being cautious! The text said "Dropbox" but the link went to a strange website. Always check where a link is going before you click!' },
            { from: 'Your Library <librarian@local-library.org>', subject: 'Book Ready for Pickup', body: 'Good news! The book you reserved, "Island of Adventure," is now available for you to pick up at the front desk.', isPhishing: false },
            { from: 'Microsoft Support <account-security@mcrsoft.com>', subject: 'Unusual sign-in activity', body: `We detected an unusual sign-in from a new location. If this wasn't you, secure your account now: <span class="link" onclick="event.stopPropagation()">Secure Your Account<span class="tooltip">http://mcrsoft-login.com/</span></span>`, isPhishing: true, reason: 'Perfect! The sender "mcrsoft.com" was a misspelling of "microsoft.com", and the link also pointed to the wrong address. These are classic phishing signs.' }
        ],
        // Level 4: Personal & Friend Scams
        [
            { from: 'service@paypal.com', subject: 'Your monthly statement is ready', body: 'Your latest PayPal statement is available. Log in to your account to view your recent activity. This is an automated message.', isPhishing: false },
            { from: 'Sarah <sarah-friend@gmail.com>', subject: 'Is this you in this picture??', body: `Hey, this is so weird, I found this picture of you online and it's getting a lot of shares... you should see it: <span class="link" onclick="event.stopPropagation()">See the picture here<span class="tooltip">http://malicious-pics.info/view</span></span>`, isPhishing: true, reason: 'Excellent work! Scammers sometimes hack accounts and send messages that seem to be from your friends. An urgent and weird message like this, even from a friend, is suspicious.' },
            { from: 'Your Dentist <reception@smilebright.com>', subject: 'Appointment Reminder', body: 'This is a friendly reminder of your dental check-up appointment tomorrow at 10:00 AM.', isPhishing: false }
        ],
        // Level 5: Panic & Payment Scams
        [
            { from: 'Epic Games <support@epicgames.com>', subject: 'Your receipt for V-Bucks purchase', body: 'Thank you for your recent purchase. Your order details are attached to this email.', isPhishing: false },
            { from: 'GeekSquad Support <billing@support-geeksquad.net>', subject: 'Invoice #GS-98275: Your Subscription Has Renewed', body: 'Dear Customer, Thank you for renewing your Total Protection plan for $399.99. This amount will be debited from your account. If you did NOT authorize this, call our fraud department at 1-800-FAKE-NUMB immediately.', isPhishing: true, reason: 'Fantastic! This scam tries to make you panic about a fake purchase, so you\'ll call a fake support number. Never trust invoices for things you didn\'t buy.' },
        ]
    ];
    
    // SVG Icons
    const ICONS = {
        CHECK: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="11" fill="#28a745" fill-opacity="0.2"></circle><circle cx="12" cy="12" r="8" fill="#28a745"></circle><path d="M9.5 12.5L11 14L14.5 10.5" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        CROSS: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w.org/2000/svg"><circle cx="12" cy="12" r="11" fill="#dc3545" fill-opacity="0.2"></circle><circle cx="12" cy="12" r="8" fill="#dc3545"></circle><path d="M13.5 10.5L10.5 13.5" stroke="white" stroke-width="2" stroke-linecap="round"></path><path d="M10.5 10.5L13.5 13.5" stroke="white" stroke-width="2" stroke-linecap="round"></path></svg>',
        TROPHY: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 11V3" stroke="#FFC107" stroke-width="2" stroke-linecap="round"/><path d="M18 5H20C21.1 5 22 5.9 22 7V13C22 14.1 21.1 15 20 15H19" stroke="#FFC107" stroke-width="2" stroke-linecap="round"/><path d="M6 5H4C2.9 5 2 5.9 2 7V13C2 14.1 2.9 15 4 15H5" stroke="#FFC107" stroke-width="2" stroke-linecap="round"/><path d="M19 15C19 18.3 15.9 21 12 21C8.1 21 5 18.3 5 15" stroke="#FFC107" stroke-width="2" stroke-linecap="round"/></svg>'
    };

    // Game State
    let state = { currentLevel: 0, currentEmailInLevel: 0, score: 0, mistakes: 0 };
    let totalEmails = levels.flat().length;

    // DOM Elements
    const introScreen = document.getElementById('intro-screen');
    const gameScreen = document.getElementById('game-screen');
    const successScreen = document.getElementById('success-screen');
    const startGameBtn = document.getElementById('start-game-btn');
    const levelDisplay = document.getElementById('level-display');
    const starCount = document.getElementById('star-count');
    const progressBar = document.getElementById('progress-bar');
    const emailContentEl = document.getElementById('email-content');
    const reportBtn = document.getElementById('report-btn');
    const openBtn = document.getElementById('open-btn');
    const feedbackModal = document.getElementById('feedback-modal');
    const feedbackIcon = document.getElementById('feedback-icon');
    const feedbackTitle = document.getElementById('feedback-title');
    const feedbackMessage = document.getElementById('feedback-message');
    const nextBtn = document.getElementById('next-btn');
    const playAgainBtn = document.getElementById('play-again-btn');

    function startGame() {
        introScreen.classList.remove('active');
        gameScreen.classList.add('active');
        loadLevel();
    }
    
    function loadLevel() {
        state.currentEmailInLevel = 0;
        levelDisplay.textContent = `Level ${state.currentLevel + 1}`;
        displayEmail();
        updateProgressBar();
    }
    
    function displayEmail() {
        if (state.currentEmailInLevel >= levels[state.currentLevel].length) {
            handleLevelComplete();
            return;
        }
        
        const email = levels[state.currentLevel][state.currentEmailInLevel];
        emailContentEl.innerHTML = `
            <p><strong>From:</strong> ${email.from.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>
            <p><strong>Subject:</strong> ${email.subject}</p>
            <hr style="border: none; border-top: 1px solid #eee; margin: 15px 0;">
            <p>${email.body}</p>
        `;
        reportBtn.disabled = false;
        openBtn.disabled = false;
    }
    
    function checkAnswer(choice) {
        reportBtn.disabled = true; openBtn.disabled = true;
        const email = levels[state.currentLevel][state.currentEmailInLevel];
        let isCorrect = (choice === 'report' && email.isPhishing) || (choice === 'open' && !email.isPhishing);
        
        if (isCorrect) {
            state.score++; starCount.textContent = state.score;
            showFeedback('Correct!', 'Great job spotting that!', ICONS.CHECK);
        } else {
            state.mistakes++;
            const reason = email.isPhishing ? email.reason : 'Oops! This was actually a safe email. Not all emails are tricky!';
            showFeedback('Not Quite!', reason, ICONS.CROSS);
        }
    }
    
    function showFeedback(title, message, icon) {
        feedbackTitle.textContent = title;
        feedbackMessage.innerHTML = message;
        feedbackIcon.innerHTML = icon;
        feedbackModal.style.display = 'flex';
    }

    function hideFeedback() {
        feedbackModal.style.display = 'none';
        state.currentEmailInLevel++;
        updateProgressBar();
        displayEmail();
    }
    
    function handleLevelComplete() {
        if (state.currentLevel + 1 < levels.length) {
            showFeedback(`Level ${state.currentLevel + 1} Complete!`, 'Excellent work! The next set of emails might be trickier.', ICONS.TROPHY);
            nextBtn.onclick = () => {
                feedbackModal.style.display = 'none';
                state.currentLevel++;
                loadLevel();
                nextBtn.onclick = hideFeedback;
            };
        } else {
            showSuccessScreen();
        }
    }

    function showSuccessScreen() {
        gameScreen.classList.remove('active');
        successScreen.classList.add('active');
        
        document.getElementById('success-points-display').innerHTML = `You earned <strong>${state.score * 10} Star Points!</strong>`;
        document.getElementById('correct-count').textContent = state.score;
        document.getElementById('mistakes-count').textContent = state.mistakes;

        let title, message;
        if (state.mistakes === 0) {
            title = "Perfect Score!";
            message = "You're a true security expert! You spotted every single email correctly. Amazing work!";
        } else if (state.mistakes <= 2) {
            title = "Expert Buster!";
            message = "Incredible job! You have a keen eye for detail and can spot tricky emails like a pro.";
        } else {
            title = "Great Work!";
            message = "You did a fantastic job protecting your inbox! Every email you play helps you get even smarter about online safety.";
        }
        document.getElementById('success-title').textContent = title;
        document.getElementById('success-message').textContent = message;
    }

    function updateProgressBar() {
        const totalEmailsInLevel = levels[state.currentLevel].length;
        const progress = (state.currentEmailInLevel / totalEmailsInLevel) * 100;
        progressBar.style.width = `${progress}%`;
    }

    startGameBtn.addEventListener('click', startGame);
    reportBtn.addEventListener('click', () => checkAnswer('report'));
    openBtn.addEventListener('click', () => checkAnswer('open'));
    nextBtn.addEventListener('click', hideFeedback);
    playAgainBtn.addEventListener('click', () => location.reload());
});