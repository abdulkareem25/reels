const reelsData = [
    {
        id: 1,
        username: "travelandexplore",
        avatar: "TE",
        caption: "Sunset views in Santorini never disappoint 🌅 #travel #greece #sunset",
        music: "Summer Vibes - Chill Beats",
        likes: 125400,
        comments: 3200,
        shares: 890,
        video: "./assets/video-1.mp4"
    },
    {
        id: 2,
        username: "foodie_adventures",
        avatar: "FA",
        caption: "Best pasta carbonara in Rome! Recipe link in bio 🍝 #foodie #italian #cooking",
        music: "Italian Romance - Acoustic",
        likes: 89300,
        comments: 2100,
        shares: 567,
        video: "./assets/video-2.mp4"
    },
    {
        id: 3,
        username: "fitness_motivation",
        avatar: "FM",
        caption: "30-day transformation challenge complete! 💪 Who's ready to start? #fitness #gym #motivation",
        music: "Beast Mode - Workout Mix",
        likes: 234500,
        comments: 5600,
        shares: 2100,
        video: "./assets/video-3.mp4"
    },
    {
        id: 4,
        username: "pet_lovers_daily",
        avatar: "PL",
        caption: "Golden retriever puppies playing in the snow ❄️🐕 Tag someone who needs to see this!",
        music: "Happy Days - Upbeat Pop",
        likes: 456700,
        comments: 8900,
        shares: 3400,
        video: "./assets/video-4.mp4"
    },
    {
        id: 5,
        username: "art_and_design",
        avatar: "AD",
        caption: "Time-lapse of creating this portrait 🎨 Took 12 hours! #art #painting #creative",
        music: "Creative Flow - Lo-Fi",
        likes: 67800,
        comments: 1200,
        shares: 445,
        video: "./assets/video-5.mp4"
    },
    {
        id: 6,
        username: "dance_crew_official",
        avatar: "DC",
        caption: "New choreography to our favorite track 🔥 Drop a ❤️ if you want the tutorial!",
        music: "Dance All Night - EDM Remix",
        likes: 189400,
        comments: 4300,
        shares: 1800,
        video: "./assets/video-6.mp4"
    },
    {
        id: 7,
        username: "tech_reviews_pro",
        avatar: "TR",
        caption: "Unboxing the latest smartphone! Full review coming soon 📱 #tech #unboxing #smartphone",
        music: "Tech Talk - Electronic",
        likes: 156700,
        comments: 3800,
        shares: 1200,
        video: "./assets/video-7.mp4"
    },
    {
        id: 8,
        username: "nature_photography",
        avatar: "NP",
        caption: "Northern Lights captured in Norway 🌌 Nature is incredible! #aurora #nature #photography",
        music: "Ambient Dreams - Chill",
        likes: 298500,
        comments: 6200,
        shares: 2900,
        video: "./assets/video-8.mp4"
    }
];

const reelsContainer = document.getElementById('reelsContainer');
const followedUsers = new Set();
const likedReels = new Set();
const savedReels = new Set();

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

function createReel(data) {
    const reel = document.createElement('div');
    reel.className = 'reel';
    reel.innerHTML = `
                <div class="top-bar">
                    <div class="top-bar-title">Reels</div>
                    <i class="ri-camera-line camera-icon"></i>
                </div>
                <div class="reel-video">
                    <video src="${data.video}" autoplay loop muted></video>
                </div>
                
                <div class="reel-overlay">
                    <div class="user-info">
                        <div class="avatar">${data.avatar}</div>
                        <div class="username">${data.username}</div>
                        <button class="follow-btn" id="followed-${data.id}" onclick="toggleFollow(${data.id})">Follow</button>
                    </div>
                    <div class="caption">${data.caption}</div>
                    <div class="music-info">
                        <i class="ri-music-2-line"></i>
                        <span>${data.music}</span>
                    </div>
                </div>

                <div class="actions">
                    <div class="action-btn" onclick="toggleLike(${data.id})">
                        <i class="ri-heart-3-line action-icon" id="like-${data.id}"></i>
                        <span class="action-count" id="like-count-${data.id}">${formatNumber(data.likes)}</span>
                    </div>
                    <div class="action-btn" onclick="showComments()">
                        <i class="ri-chat-3-line action-icon"></i>
                        <span class="action-count">${formatNumber(data.comments)}</span>
                    </div>
                    <div class="action-btn" onclick="showShare()">
                        <i class="ri-share-forward-line action-icon"></i>
                        <span class="action-count">${formatNumber(data.shares)}</span>
                    </div>
                    <div class="action-btn" onclick="toggleSave(${data.id})">
                        <i class="ri-bookmark-line action-icon" id="save-${data.id}"></i>
                    </div>
                    <div class="action-btn">
                        <div class="music-disc">
                            <i class="ri-music-2-line" style="color: white; font-size: 16px;"></i>
                        </div>
                    </div>
                </div>
            `;
    return reel;
}

function toggleFollow(reelId) {
    const followIcon = document.getElementById(`followed-${reelId}`);
    if (followedUsers.has(reelId)) {
        followedUsers.delete(reelId);
        followIcon.textContent ='Follow';
        followIcon.style.background ='white';
        followIcon.style.color ='black';
    } else {
        followedUsers.add(reelId);
        followIcon.textContent ='Following';
        followIcon.style.background ='transparent';
        followIcon.style.color ='white';
    }
}

function toggleLike(reelId) {
    const likeIcon = document.getElementById(`like-${reelId}`);
    const likeCount = document.getElementById(`like-count-${reelId}`);
    const reel = reelsData.find(r => r.id === reelId);

    if (likedReels.has(reelId)) {
        likedReels.delete(reelId);
        likeIcon.classList.remove('liked');
        likeIcon.classList.add('ri-heart-3-line');
        likeIcon.classList.remove('ri-heart-3-fill');
        reel.likes--;
    } else {
        likedReels.add(reelId);
        likeIcon.classList.add('liked');
        likeIcon.classList.remove('ri-heart-3-line');
        likeIcon.classList.add('ri-heart-3-fill');
        reel.likes++;
    }

    likeCount.textContent = formatNumber(reel.likes);
}

function toggleSave(reelId) {
    const saveIcon = document.getElementById(`save-${reelId}`);

    if (savedReels.has(reelId)) {
        savedReels.delete(reelId);
        saveIcon.classList.remove('saved');
        saveIcon.classList.add('ri-bookmark-line');
        saveIcon.classList.remove('ri-bookmark-fill');
    } else {
        savedReels.add(reelId);
        saveIcon.classList.add('saved');
        saveIcon.classList.remove('ri-bookmark-line');
        saveIcon.classList.add('ri-bookmark-fill');
    }
}

function showComments() {
    alert('Comments section - This would open a comments modal in the real app');
}

function showShare() {
    alert('Share options - This would open share options in the real app');
}

// Initialize reels
reelsData.forEach(data => {
    const reel = createReel(data);
    reelsContainer.appendChild(reel);
});