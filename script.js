let selectedCategory = "";
let showOnlyFavorites = false;

function searchTools() {

    const input = document.getElementById("searchInput");

    const searchText = input.value.toLowerCase().trim();

    const tools = document.querySelectorAll(".tool-card");

    let visibleCount = 0;
    const toolCount = document.getElementById("toolCount");

    tools.forEach(function(tool) {

        const toolInfo = tool.textContent.toLowerCase();

        const toolCategory = (tool.dataset.category || "").toLowerCase();

        const matchesSearch = toolInfo.includes(searchText);
const matchesCategory =
    selectedCategory === "" ||
    toolCategory === selectedCategory.toLowerCase();

const matchesFavorite =
    !showOnlyFavorites ||
    tool.querySelector(".favorite-btn").classList.contains("active");

if (matchesSearch && matchesCategory && matchesFavorite) {
    tool.style.display = "flex";
    visibleCount++;
} else {
    tool.style.display = "none";
}

    });

     const noResults = document.getElementById("noResults");

    if (visibleCount === 0) {
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
    }

    toolCount.textContent = "Showing " + visibleCount + " AI Tools";

}

function filterCategory(categoryName) {

    selectedCategory = categoryName;

    const categories = document.querySelectorAll(".category");

    categories.forEach(function(category) {

        category.classList.remove("active");

        if (category.textContent.trim() ===
            (categoryName || "All Categories")) {

            category.classList.add("active");
        }

    });

    searchTools();

}
function sortToolsAZ() {

    const toolList = document.querySelector(".tool-list");

    const tools = Array.from(
        toolList.querySelectorAll(".tool-card")
    );

    tools.sort(function(a, b) {

        const nameA = a.dataset.name.toLowerCase();
        const nameB = b.dataset.name.toLowerCase();

        return nameA.localeCompare(nameB);

    });

    tools.forEach(function(tool) {
        toolList.appendChild(tool);
    });

}
sortToolsAZ();
function updateThemeButton() {
    console.log("Theme:", document.body.classList.contains("dark-mode"));

    const themeButton = document.getElementById("themeToggle");

    if (!themeButton) return;

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "Light Mode";
    } else {
        themeButton.textContent = "Dark Mode";
    }

}

function toggleDarkMode() {

    document.body.classList.toggle("dark-mode");

    const currentTheme = document.body.classList.contains("dark-mode")
        ? "dark"
        : "light";

    localStorage.setItem("theme", currentTheme);

    updateThemeButton();

}

const savedTheme = localStorage.getItem("theme");

document.body.classList.toggle("dark-mode", savedTheme === "dark");

updateThemeButton();

// Back To Top Button
document.addEventListener("DOMContentLoaded", function() {

    const backToTop = document.getElementById("backToTop");

    if (!backToTop) return;

    window.addEventListener("scroll", function() {

        if (window.scrollY > 300) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }

    });

    backToTop.addEventListener("click", function() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});
// Favorite Feature with localStorage

let favorites = JSON.parse(
    localStorage.getItem("favoriteTools")
) || [];

const favoriteButtons = document.querySelectorAll(".favorite-btn");

favoriteButtons.forEach(function(button) {

    const toolCard = button.closest(".tool-card");
    const toolName = toolCard.querySelector("h3").textContent.trim();

    // Check saved favorites
    if (favorites.includes(toolName)) {
        button.classList.add("active");
        button.textContent = "★ Added to Favorites";
    }

    button.addEventListener("click", function() {

        if (favorites.includes(toolName)) {

            favorites = favorites.filter(function(name) {
                return name !== toolName;
            });

            button.classList.remove("active");
            button.textContent = "☆ Add to Favorites";

        } else {

            favorites.push(toolName);

            button.classList.add("active");
            button.textContent = "★ Added to Favorites";

        }

        // Save favorites
localStorage.setItem(
    "favoriteTools",
    JSON.stringify(favorites)
);

searchTools();
updateFavoriteCount();

});
});
const favoriteFilter = document.getElementById("favoriteFilter");

function updateFavoriteCount() {

    favoriteFilter.textContent =
        "My Favorites (" + favorites.length + ")";

}

favoriteFilter.addEventListener("click", function() {

    showOnlyFavorites = true;

    favoriteFilter.classList.add("active");

    searchTools();

});

function showAllTools() {

    showOnlyFavorites = false;

    favoriteFilter.classList.remove("active");

    searchTools();

}
updateFavoriteCount();
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
// =================================
// TOOL DETAILS POPUP
// =================================


function openToolDetails(toolName) {

    const popup = document.getElementById("toolPopup");

    const toolData = {

    "Plantix": {
        name: "Plantix",
        category: "Agriculture",
        logo: "https://logoapi.sh/icon/plantix.net.svg",
        subtitle: "AI-powered plant disease detection",
        description: "AI-powered plant disease detection and crop advice.",
        pricing: "Check Price",
        website: "https://plantix.net/"
    },

    "QuickBooks": {
        name: "QuickBooks",
        category: "Accounting",
        logo: "https://logoapi.sh/icon/quickbooks.intuit.com.svg",
        subtitle: "AI-powered accounting software",
        description: "QuickBooks helps businesses manage accounting, invoices, expenses and financial records.",
        pricing: "Free Trial",
        website: "https://quickbooks.intuit.com/"
    },

    "Khanmigo": {
        name: "Khanmigo",
        category: "Education",
        logo: "https://logoapi.sh/icon/khanacademy.org.svg",
        subtitle: "AI-powered learning assistant",
        description: "Khanmigo is an AI-powered learning assistant designed to help students learn and teachers support their classrooms.",
        pricing: "Free Options",
        website: "https://www.khanacademy.org/khan-labs"
    },

    "Ada Health": {
    name: "Ada Health",
    category: "Healthcare",
    logo: "https://logoapi.sh/icon/ada.com.svg",
    subtitle: "AI-powered health assessment",
    description: "Ada Health is an AI-powered health assessment tool that helps users understand their symptoms and explore possible health information.",
    pricing: "Free",
    website: "https://ada.com/"
},

"Duolingo": {
    name: "Duolingo",
    category: "Education",
    logo: "https://logoapi.sh/icon/duolingo.com.svg",
    subtitle: "AI-powered language learning",
    description: "Duolingo is a language learning platform that helps users practice languages through interactive lessons and personalized learning.",
    pricing: "Free Options",
    website: "https://www.duolingo.com/"
},

    "Gemini": {
        name: "Gemini",
         category: "AI Productivity",
        logo: "https://logoapi.sh/icon/gemini.google.com.svg",
        subtitle: "Google AI assistant",
        description: "Gemini is Google's AI assistant for writing, learning, research, coding and creative tasks.",
        pricing: "Free Options",
        website: "https://gemini.google.com/"
    },

    "Claude": {
        name: "Claude",
       category: "AI Writing",
        logo: "https://logoapi.sh/icon/claude.ai.svg",
        subtitle: "AI assistant for writing and coding",
        description: "Claude is an AI assistant by Anthropic that helps with writing, coding, analysis and problem solving.",
        pricing: "Free Options",
        website: "https://claude.ai/"
    },

    "DeepSeek": {
        name: "DeepSeek",
       category: "AI Coding",
        logo: "https://logoapi.sh/icon/deepseek.com.svg",
        subtitle: "AI reasoning and coding assistant",
        description: "DeepSeek is an AI assistant designed for reasoning, coding, mathematics and research.",
        pricing: "Free",
        website: "https://www.deepseek.com/"
    },

    "Perplexity": {
        name: "Perplexity",
      category: "AI Search",
        logo: "https://logoapi.sh/icon/perplexity.ai.svg",
        subtitle: "AI-powered search engine",
        description: "Perplexity is an AI-powered search engine that helps users find information and explore topics with cited sources.",
        pricing: "Free Options",
        website: "https://www.perplexity.ai/"
    },

    "Grok": {
        name: "Grok",
      category: "AI Productivity",
        logo: "https://logoapi.sh/icon/grok.com.svg",
        subtitle: "AI assistant by xAI",
        description: "Grok is an AI assistant by xAI that helps with questions, research, reasoning and creative tasks.",
        pricing: "Free Options",
        website: "https://grok.com/"
    },

    "ChatGPT": {
        name: "ChatGPT",
       category: "AI Productivity",
        logo: "https://logoapi.sh/icon/openai.com.svg",
        subtitle: "AI assistant by OpenAI",
        description: "ChatGPT is an AI assistant that helps users with writing, coding, learning, research and creative tasks.",
        pricing: "Free Options",
        website: "https://chatgpt.com/"
    },

    "Microsoft Copilot": {
        name: "Microsoft Copilot",
      category: "AI Productivity",
        logo: "https://logoapi.sh/icon/copilot.microsoft.com.svg",
        subtitle: "AI productivity assistant",
        description: "Microsoft Copilot is an AI assistant that helps users with productivity, research, writing and everyday tasks.",
        pricing: "Free Options",
        website: "https://copilot.microsoft.com/"
    },

    "NotebookLM": {
        name: "NotebookLM",
        category: "AI Research",
        logo: "https://logoapi.sh/icon/notebooklm.google.com.svg",
        subtitle: "AI research assistant by Google",
        description: "NotebookLM helps users understand, summarize and explore information from their uploaded documents and sources.",
        pricing: "Free Options",
        website: "https://notebooklm.google.com/"
    },

    "Gamma": {
        name: "Gamma",
       category: "AI Presentation",
        logo: "https://logoapi.sh/icon/gamma.app.svg",
        subtitle: "AI presentation maker",
        description: "Gamma helps users create presentations, documents and websites with AI-powered design tools.",
        pricing: "Free Options",
        website: "https://gamma.app/"
    },

    "QuillBot": {
        name: "QuillBot",
   category: "AI Writing",
        logo: "https://logoapi.sh/icon/quillbot.com.svg",
        subtitle: "AI writing assistant",
        description: "QuillBot helps users paraphrase, improve grammar, summarize text and edit their writing.",
        pricing: "Free Options",
        website: "https://quillbot.com/"
    }


};

    const tool = toolData[toolName];

    if (!tool) return;

    document.getElementById("popupTitle").textContent = tool.name;
    document.getElementById("popupCategory").textContent = tool.category;

    document.getElementById("popupLogo").src = tool.logo;
    document.getElementById("popupLogo").alt = tool.name + " Logo";

    document.getElementById("popupSubtitle").textContent = tool.subtitle;
    document.getElementById("popupDescription").textContent = tool.description;

    document.getElementById("popupInfoName").textContent = tool.name;
    document.getElementById("popupInfoCategory").textContent = tool.category;
    document.getElementById("popupPricing").textContent = tool.pricing;

    document.getElementById("popupWebsite").href = tool.website;

    const previewImage = document.querySelector(".popup-image img");
    const previewText = document.querySelector(".popup-image span");

    previewImage.src = tool.logo;
    previewImage.alt = tool.name + " Logo";
    previewText.textContent = tool.name;

    popup.style.display = "flex";
}

function closeToolPopup() {

    document.getElementById("toolPopup").style.display = "none";

}


// Close popup when clicking outside

document.getElementById("toolPopup").addEventListener("click", function(event) {

    if (event.target === this) {
        closeToolPopup();
    }

});
// Test automatic deployment
