import React, { useState } from "react";

// 외부 링크는 이 부분에서만 수정하면 됩니다.
const LINKS = {
  youtube: {
    dog: "https://www.youtube.com/results?search_query=강아지+건강관리+양육방법",
    cat: "https://www.youtube.com/results?search_query=고양이+건강관리+양육방법",
    bird: "https://www.youtube.com/results?search_query=반려조+앵무새+건강관리+양육방법"
  },
  game: "", // 미니게임 주소를 입력하면 버튼이 자동으로 활성화됩니다.
  products: "https://www.genbody.co.kr/products/veterinary01",
  animalProtection: "https://www.animal.go.kr/"
};

const pets = [
  {
    id: "dog", name: "강아지", english: "DOG", emoji: "🐶", color: "pink",
    description: "사람과 깊은 유대감을 형성하며 활발하고 사회적인 반려동물입니다.",
    lifespan: "약 10~15년",
    personality: "충성심이 강하고 사교적이며 활동적",
    food: "연령, 체중 및 건강 상태에 맞는 전용 사료",
    environment: "산책 공간, 놀이 공간 및 편안한 휴식 장소",
    care: "목욕, 빗질, 발톱 및 치아 관리",
    health: "정기검진, 예방접종, 기생충 및 체중 관리",
    tip: "매일 충분히 산책하고 보호자와 교감하는 시간을 가져주세요.",
    careText: "산책, 영양, 목욕, 위생 및 건강관리 방법을 알아보세요."
  },
  {
    id: "cat", name: "고양이", english: "CAT", emoji: "🐱", color: "mint",
    description: "독립적인 성향과 호기심을 지니며 자신만의 방식으로 애정을 표현합니다.",
    lifespan: "약 12~18년",
    personality: "독립적이고 호기심이 많으며 영역을 중요하게 생각함",
    food: "고양이 전용 균형 잡힌 사료와 충분한 수분",
    environment: "안전한 실내 공간, 캣타워 및 숨을 수 있는 장소",
    care: "화장실 청결, 털 빗질, 발톱 및 치아 관리",
    health: "정기검진, 예방접종, 신장 및 비뇨기 건강 관리",
    tip: "깨끗한 화장실과 충분한 놀이 환경을 제공해주세요.",
    careText: "식사, 화장실, 털 관리 및 질병 예방 방법을 알아보세요."
  },
  {
    id: "bird", name: "반려조", english: "BIRD", emoji: "🦜", color: "lavender",
    description: "아름다운 깃털과 다양한 소리, 사회적 교감이 매력적인 반려동물입니다.",
    lifespan: "종에 따라 수년~수십 년",
    personality: "지능적이고 사회적이며 주변 환경에 민감함",
    food: "종에 적합한 펠렛, 씨앗 및 채소",
    environment: "안전한 새장, 적절한 온습도와 활동 공간",
    care: "새장 청소, 깃털 및 부리 상태 확인",
    health: "정기적인 조류 전문 진료 및 호흡기·식욕 관찰",
    tip: "종에 맞는 먹이와 안전한 활동 공간을 마련해주세요.",
    careText: "먹이, 새장 위생, 환경관리 및 건강관리 방법을 알아보세요."
  }
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export default function App() {
  const [selectedPet, setSelectedPet] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const gameConnected = LINKS.game.trim().length > 0;
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app">
      <header className="header">
        <a href="#home" className="logo" onClick={closeMenu}>🐾 Paw &amp; Bloom</a>
        <button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="메뉴 열기" aria-expanded={menuOpen}>
          {menuOpen ? "✕" : "☰"}
        </button>
        <nav className={menuOpen ? "nav active" : "nav"}>
          <a href="#pets" onClick={closeMenu}>반려동물 소개</a>
          <a href="#care" onClick={closeMenu}>케어 가이드</a>
          <a href="#donation" onClick={closeMenu}>유기동물 후원</a>
          <a href="#products" onClick={closeMenu}>진단키트</a>
        </nav>
        <a href="#donation" className="header-button">함께하기 ♡</a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">A LITTLE MORE LOVE FOR PETS</span>
            <h1>작은 생명과 함께하는<br /><span>따뜻한 세상</span></h1>
            <p>강아지, 고양이, 새와 함께하는 행복한 일상!<br />반려동물의 모든 것을 Paw &amp; Bloom에서 만나보세요.</p>
            <div className="hero-buttons">
              <a href="#pets" className="primary-button">반려동물 알아보기 →</a>
              <a href="#donation" className="secondary-button">사랑 나누기 ♡</a>
            </div>
            <div className="hero-keywords"><span>♡ 건강한 반려생활</span><span>♡ 따뜻한 나눔</span><span>♡ 행복한 동행</span></div>
          </div>
          <div className="hero-animals" aria-label="강아지, 고양이, 앵무새 그림">
            <div className="animal-circle dog-circle">🐶</div>
            <div className="animal-circle cat-circle">🐱</div>
            <div className="animal-circle bird-circle">🦜</div>
            <span className="floating-heart">♡</span><span className="floating-star">✿</span>
          </div>
        </section>

        <section className="intro-strip">
          <div><span>🐶</span><strong>사랑으로 돌보고</strong></div>
          <div><span>🐱</span><strong>관심으로 이해하고</strong></div>
          <div><span>🦜</span><strong>함께 행복해지는 세상</strong></div>
        </section>

        <section className="section pets-section" id="pets">
          <SectionHeading eyebrow="MEET OUR FRIENDS" title="우리의 소중한 친구들" description="서로 다른 매력을 가진 반려동물들의 특징과 행복한 생활을 위한 기본 정보를 알아보세요." />
          <div className="pet-filter">
            {[{id:"all",label:"전체 보기"},{id:"dog",label:"🐶 강아지"},{id:"cat",label:"🐱 고양이"},{id:"bird",label:"🦜 새"}].map(item => (
              <button key={item.id} className={selectedPet === item.id ? "filter-button selected" : "filter-button"} onClick={() => setSelectedPet(item.id)}>{item.label}</button>
            ))}
          </div>
          <div className="pet-grid">
            {pets.filter(pet => selectedPet === "all" || pet.id === selectedPet).map(pet => (
              <article className={`pet-card ${pet.color}`} key={pet.id}>
                <div className="pet-emoji">{pet.emoji}</div>
                <span className="pet-english">{pet.english}</span>
                <h3>{pet.name}</h3>
                <p className="pet-description">{pet.description}</p>
                <div className="pet-info">
                  <div className="pet-detail"><span>평균 수명</span><strong>{pet.lifespan}</strong></div>
                  <div className="pet-detail"><span>성격 및 특징</span><strong>{pet.personality}</strong></div>
                  <div className="pet-detail"><span>식사 관리</span><strong>{pet.food}</strong></div>
                  <div className="pet-detail"><span>생활환경</span><strong>{pet.environment}</strong></div>
                  <div className="pet-detail"><span>일상 케어</span><strong>{pet.care}</strong></div>
                  <div className="pet-detail"><span>건강관리</span><strong>{pet.health}</strong></div>
                </div>
                <div className="pet-tip"><span>💡 CARE TIP</span><p>{pet.tip}</p></div>
              </article>
            ))}
          </div>
          <p className="notice">※ 수명과 관리 방법은 품종, 종, 건강 상태 및 사육환경에 따라 달라질 수 있습니다.</p>
        </section>

        <section className="section care-section" id="care">
          <SectionHeading eyebrow="LOVE & CARE" title="건강하게 함께하는 방법" description="반려동물별 올바른 사육방법과 건강관리 정보를 영상으로 배워보세요." />
          <div className="care-grid">
            {pets.map(pet => (
              <article className="care-card" key={pet.id}>
                <div className={`care-icon ${pet.color}`}>{pet.emoji}</div>
                <span className="care-category">{pet.english} CARE GUIDE</span>
                <h3>{pet.name} 케어 가이드</h3>
                <p>{pet.careText}</p>
                <a href={LINKS.youtube[pet.id]} target="_blank" rel="noopener noreferrer" className="youtube-button">▶ 유튜브 영상 보기</a>
              </article>
            ))}
          </div>
          <div className="youtube-guide">
            <span>📌 영상 선정 안내</span>
            <p>각 버튼은 해당 반려동물의 케어 관련 유튜브 검색 결과로 연결됩니다. 최근 1년 이내 영상 중 조회수가 높은 영상을 선택하려면 유튜브 검색 필터에서 업로드 날짜를 최근 1년으로 설정하고, 정렬 기준을 조회수로 선택해주세요. 현재 사이트는 유튜브 전체 영상의 조회수 순위를 자동 검증하지 않습니다.</p>
          </div>
          <p className="notice">※ 케어 방법은 반려동물의 품종, 나이 및 건강 상태에 따라 달라질 수 있습니다. 질병이 의심되면 수의사와 상담하세요.</p>
        </section>

        <section className="section donation-section" id="donation">
          <SectionHeading eyebrow="SHARE YOUR LOVE" title="작은 발자국이 만드는 큰 사랑" description="세상 모든 동물이 안전하고 행복한 삶을 누릴 수 있도록 함께해주세요." />
          <div className="donation-card">
            <div className="donation-animals">🐕 🐈 🐾</div>
            <span className="donation-label">PAW PRINT PROJECT</span>
            <h3>사랑의 발자국 프로젝트</h3>
            <p>작은 관심과 참여가 유기동물에게 새로운 희망이 됩니다.<br />준비된 미니게임에 참여해보세요!</p>
            <div className="game-placeholder">
              <div className="game-icon">🎮</div>
              <h4>나만의 미니게임 공간</h4>
              <p>이곳에 제작한 미니게임을 연결할 예정입니다.</p>
              {gameConnected ? (
                <a href={LINKS.game} target="_blank" rel="noopener noreferrer" className="game-button">미니게임 시작하기 →</a>
              ) : (
                <button className="game-button disabled" disabled>미니게임 준비 중</button>
              )}
              <span className="game-status">{gameConnected ? "게임이 연결되었습니다." : "App.jsx 상단 LINKS.game에 게임 주소를 입력하면 버튼이 활성화됩니다."}</span>
            </div>
            <a href={LINKS.animalProtection} target="_blank" rel="noopener noreferrer" className="donation-link">유기동물 보호 및 입양 정보 알아보기 →</a>
            <p className="donation-disclaimer">※ 현재 연결은 동물보호정보 안내 사이트이며, 실제 후원금 결제 기능은 포함되어 있지 않습니다.</p>
          </div>
        </section>

        <section className="section product-section" id="products">
          <div className="product-content">
            <div className="product-emoji">🧪 🐾</div>
            <span className="eyebrow">PET HEALTH &amp; DIAGNOSTICS</span>
            <h2>소중한 가족의 건강,<br />관심과 확인에서 시작됩니다.</h2>
            <p>반려동물의 건강관리를 위한<br />다양한 동물용 진단제품을 소개합니다.<br />GenBody의 제품 정보를 확인해보세요.</p>
            <a href={LINKS.products} target="_blank" rel="noopener noreferrer" className="primary-button product-button">GenBody 진단제품 살펴보기 →</a>
            <div className="product-features">
              <div><span>🔬</span><strong>진단제품 소개</strong></div>
              <div><span>📋</span><strong>제품 정보 확인</strong></div>
              <div><span>♡</span><strong>건강한 반려생활</strong></div>
            </div>
            <p className="notice">※ 제품별 검사 대상, 사용 목적 및 사용 방법은 공식 제품 안내를 확인해주세요.</p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">🐾 Paw &amp; Bloom</a>
        <p className="footer-message">모든 생명은 소중하니까. ♡</p>
        <div className="footer-links">
          <a href="#pets">반려동물 소개</a><a href="#care">케어 가이드</a><a href="#donation">유기동물 후원</a><a href="#products">진단키트</a>
        </div>
        <div className="footer-line" />
        <small>© 2026 Paw &amp; Bloom. All rights reserved.</small>
      </footer>

      <a href="#home" className="top-button" aria-label="맨 위로">↑</a>
    </div>
  );
}