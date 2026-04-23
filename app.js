const newsData = [
    {
        id: 1,
        title: "‘간암 투병’ 김정태, 재발 가능성에...”가족들 위해 아직 안돼” 오열",
        category: "diet",
        thumb: "https://via.placeholder.com/80/222/fff?text=News1",
        link: "https://www.newspic.kr/view.html?nid=2026042310100976487"
    },
    {
        id: 2,
        title: "'전진♥' 류이서 \"화장 연하면 경위서\"...혹독한 승무원 세계 공개",
        category: "celeb",
        thumb: "https://via.placeholder.com/80/222/fff?text=News2",
        link: "https://www.newspic.kr/view.html?nid=2026042321250250994"
    },
    {
        id: 3,
        title: "염정아, 병원장 남편에 “자기야♥”... 남편은 덱스 향한 무한 애정",
        category: "celeb",
        thumb: "https://via.placeholder.com/80/222/fff?text=News3",
        link: "https://www.newspic.kr/view.html?nid=2026042313413831575"
    },
    {
        id: 4,
        title: "올여름 역대급 폭염 예고... 벌써부터 땀나네",
        category: "weather",
        thumb: "https://via.placeholder.com/80/222/fff?text=Hot",
        link: "https://www.newspic.kr/main?category=CA02"
    }
];

const hookTemplates = {
    weather: [
        "와 오늘 날씨 실화냐... 벌써부터 더운데 올여름 진짜 조심해야겠다;;",
        "다들 이거 봤어? 올해 역대급 폭염 온대;; 미리미리 준비 안 하면 큰일 날 듯",
        "나만 더운 거 아니지? 오늘 뜬 기사 보니까 올해 진짜 장난 아니라네..."
    ],
    diet: [
        "와... 이거 진짜임? 다이어트 하는 사람들 꼭 봐야 할 뉴스 떴다;;",
        "나도 오늘부터 이거 보고 식단 다시 짜려고... 역시 정보가 생명이다 ㄹㅇ",
        "이거 보고 소름 돋았잖아;; 건강 챙기려면 이거 무조건 알고 있어야 함!"
    ],
    celeb: [
        "방금 뜬 연예 뉴스 봤어? OOO 진짜 대박이다... 다들 알고 있었음?",
        "와;; 이 사람 비결이 이거였다니 소름 돋네. 나도 따라 해봐야지",
        "오늘 연예가 핫이슈;; 이거 내용 진짜 충격적이다... 다들 어떻게 생각해?"
    ],
    life: [
        "다들 이거 알고 있었어? 모르면 손해보는 생활 꿀팁 기사 떴다!",
        "와 이거 보고 무릎을 탁 쳤네;; 나만 모르고 살았던 건가...",
        "진짜 대박 정보다... 친구들한테도 공유해줘야겠음;; 꼭 확인해봐!"
    ],
    default: [
        "와... 오늘 뜬 뉴스 봤어? 이거 진짜 조심해야겠다;; 다들 이거 알고 있었음?",
        "방금 뜬 뉴스인데 내용이 좀 충격적이네... 다들 한번 봐봐;;",
        "이거 진짜 중요한 뉴스인 듯. 나도 보고 깜짝 놀랐다... 공유할게!"
    ]
};

const productSuggestions = {
    weather: [
        { name: "휴대용 넥밴드 선풍기", keyword: "넥밴드선풍기" },
        { name: "가정용 제습기", keyword: "제습기" },
        { name: "냉감 바디필로우", keyword: "냉감바디필로우" }
    ],
    diet: [
        { name: "제로 칼로리 음료", keyword: "제로음료" },
        { name: "저당 닭가슴살 도시락", keyword: "닭가슴살도시락" },
        { name: "실내 자전거/홈트", keyword: "실내자전거" }
    ],
    celeb: [
        { name: "기사 속 화장품/뷰티", keyword: "화장품" },
        { name: "트렌디한 패션 잡화", keyword: "패션잡화" },
        { name: "연예인 영양제", keyword: "멀티비타민" }
    ],
    life: [
        { name: "자취생 필수 생필품", keyword: "생필품" },
        { name: "강력한 배수구 세정제", keyword: "배수구세정제" },
        { name: "미니 공기청정기", keyword: "미니공기청정기" }
    ],
    tech: [
        { name: "가성비 무선 이어폰", keyword: "무선이어폰" },
        { name: "고속 멀티 충전기", keyword: "고속충전기" },
        { name: "태블릿 거치대", keyword: "태블릿거치대" }
    ],
    default: [
        { name: "오늘의 랭킹 상품", keyword: "쿠팡랭킹" },
        { name: "로켓배송 베스트", keyword: "로켓배송" }
    ]
};

const productIntroTemplates = {
    weather: "👉 벌써부터 더운 거 실화냐... 작년에 품절대란 났던 아이템 미리 쟁여둬: ",
    diet: "👉 나도 오늘부터 이거로 식단 들어간다... 다같이 관리하자: ",
    celeb: "👉 OOO가 실제 쓴다는 아이템 정보는 여기: ",
    life: "👉 우리집 삶의 질 수직 상승시켜준 꿀템: ",
    default: "👉 같이 보면 좋은 연관 상품 추천: "
};

const FTC_NOTICE = "\n\n(이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.)";

document.addEventListener('DOMContentLoaded', () => {
    const newsList = document.getElementById('news-list');
    const newsTitleInput = document.getElementById('news-title');
    const categorySelect = document.getElementById('category');
    const newsLinkInput = document.getElementById('news-link');
    const coupangLinkInput = document.getElementById('coupang-link');
    const generateBtn = document.getElementById('generate-btn');
    const copyBtn = document.getElementById('copy-btn');
    const resultArea = document.getElementById('result-area');
    const toast = document.getElementById('toast');
    const productRecSection = document.getElementById('product-recommendation');
    const productButtons = document.getElementById('product-buttons');

    let selectedProduct = "";

    // 1. 뉴스 리스트 렌더링
    function renderNews() {
        newsList.innerHTML = '';
        newsData.forEach(news => {
            const card = document.createElement('div');
            card.className = 'news-card';
            card.innerHTML = `
                <img src="${news.thumb}" alt="thumb">
                <div class="news-info">
                    <span class="category">${news.category.toUpperCase()}</span>
                    <h3>${news.title}</h3>
                </div>
            `;
            card.onclick = () => selectNews(news);
            newsList.appendChild(card);
        });
    }

    // 2. 뉴스 선택 시 폼 채우기
    function selectNews(news) {
        newsTitleInput.value = news.title;
        categorySelect.value = news.category;
        renderProductPills(news.category);
    }

    // 3. 추천 상품 버튼 생성
    function renderProductPills(category) {
        productButtons.innerHTML = '';
        const items = productSuggestions[category] || productSuggestions.default;
        
        items.forEach(item => {
            const pill = document.createElement('div');
            pill.className = 'pill';
            pill.innerText = item.name;
            pill.onclick = () => {
                // 기존 선택 해제
                document.querySelectorAll('.pill').forEach(p => p.classList.remove('selected'));
                pill.classList.add('selected');
                selectedProduct = item.name;
                
                // 쿠팡 검색 페이지 새 창 열기 (사용자가 링크를 따오기 쉽게)
                const searchUrl = `https://partners.coupang.com/#/search/products?q=${encodeURIComponent(item.keyword)}`;
                window.open(searchUrl, '_blank');
                
                coupangLinkInput.placeholder = `${item.name}의 파트너스 링크를 복사해오세요`;
            };
            productButtons.appendChild(pill);
        });
        
        productRecSection.style.display = 'block';
    }

    // 카테고리 수동 변경 시에도 업데이트
    categorySelect.onchange = () => {
        renderProductPills(categorySelect.value);
    };

    // 4. 포스트 생성
    generateBtn.onclick = () => {
        const title = newsTitleInput.value;
        const category = categorySelect.value;
        const newsLink = newsLinkInput.value || "[뉴스픽 링크]";
        const coupangLink = coupangLinkInput.value || "[쿠팡 링크]";

        if (!title) {
            alert('먼저 뉴스를 선택하거나 제목을 입력해주세요!');
            return;
        }

        const templates = hookTemplates[category] || hookTemplates.default;
        const randomHook = templates[Math.floor(Math.random() * templates.length)];
        const productIntro = productIntroTemplates[category] || productIntroTemplates.default;

        const finalPost = `${randomHook}\n\n자세한 내용은 여기 참고해봐 👉 ${newsLink}\n\n${productIntro}${coupangLink}${FTC_NOTICE}`;
        
        resultArea.innerText = finalPost;
        resultArea.style.display = 'block';
        copyBtn.style.display = 'block';
        
        resultArea.scrollIntoView({ behavior: 'smooth' });
    };

    // 4. 복사 기능
    copyBtn.onclick = () => {
        navigator.clipboard.writeText(resultArea.innerText).then(() => {
            showToast();
        });
    };

    function showToast() {
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2000);
    }

    renderNews();
});
