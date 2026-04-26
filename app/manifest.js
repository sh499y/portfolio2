export default function manifest() {
    return {
        name: "Błażej Pawlaczyk — Web Developer",
        short_name: "B.Pawlaczyk",
        description: "Portfolio Błażeja Pawlaczyka — Web Developer",
        start_url: "/",
        display: "standalone",
        background_color: "#000000",
        theme_color: "#86f7a2",
        icons: [
            {
                src: "/profile.png",
                sizes: "192x192",
                type: "image/png",
            },
            {
                src: "/profile.png",
                sizes: "512x512",
                type: "image/png",
            },
        ],
    };
}
