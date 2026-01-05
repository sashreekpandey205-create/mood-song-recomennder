export interface Song {
    title: string
    artist: string
    listenLink: string
    moods: string[]
}

export const songs: Song[] = [
    // Happy
    {
        title: "Happy",
        artist: "Pharrell Williams",
        listenLink: "https://open.spotify.com/track/60nZcImufyMA1SF4YocCuL",
        moods: ["happy", "energetic"],
    },
    {
        title: "Walking On Sunshine",
        artist: "Katrina & The Waves",
        listenLink: "https://open.spotify.com/track/05wIrZSwuaVWhcv5FfqeH0",
        moods: ["happy", "energetic"],
    },
    {
        title: "Can't Stop the Feeling!",
        artist: "Justin Timberlake",
        listenLink: "https://open.spotify.com/track/1WkMM26hpfFqqLLh5047d0",
        moods: ["happy", "energetic"],
    },
    {
        title: "Uptown Funk",
        artist: "Mark Ronson ft. Bruno Mars",
        listenLink: "https://open.spotify.com/track/32OlwWuMpZ6b0aN2RZOeMS",
        moods: ["happy", "energetic", "motivated"],
    },
    {
        title: "Good as Hell",
        artist: "Lizzo",
        listenLink: "https://open.spotify.com/track/6hvczQ05jc1yGlp9zhb95V",
        moods: ["happy", "motivated"]
    },

    // Sad
    {
        title: "Someone Like You",
        artist: "Adele",
        listenLink: "https://open.spotify.com/track/4kflIGfjkRGfuFpe7eD0eO",
        moods: ["sad", "calm"],
    },
    {
        title: "Fix You",
        artist: "Coldplay",
        listenLink: "https://open.spotify.com/track/7LVHVU3tWfcxj5aiPFEW4Q",
        moods: ["sad", "calm"],
    },
    {
        title: "All I Want",
        artist: "Kodaline",
        listenLink: "https://open.spotify.com/track/0NlGoUyOJSuSHmngoibVAs",
        moods: ["sad", "calm"],
    },
    {
        title: "Skinny Love",
        artist: "Bon Iver",
        listenLink: "https://open.spotify.com/track/2cbic3TiUENlJX91y42bXq",
        moods: ["sad", "calm"],
    },

    // Energetic
    {
        title: "Eye of the Tiger",
        artist: "Survivor",
        listenLink: "https://open.spotify.com/track/2KH16WveZQTStUAe72Adk5",
        moods: ["energetic", "motivated", "angry"],
    },
    {
        title: "Don't Stop Me Now",
        artist: "Queen",
        listenLink: "https://open.spotify.com/track/5T8EDUDqKcs6OSOwEsfqG7",
        moods: ["energetic", "happy"],
    },
    {
        title: "Lose Yourself",
        artist: "Eminem",
        listenLink: "https://open.spotify.com/track/5Z01UMMf7V1o0MzF86s6WJ",
        moods: ["energetic", "motivated", "angry"],
    },
    {
        title: "Blinding Lights",
        artist: "The Weeknd",
        listenLink: "https://open.spotify.com/track/0VjIjW4GlUZAMYd2vXMwbv",
        moods: ["energetic"]
    },

    // Calm / Chill
    {
        title: "Weightless",
        artist: "Marconi Union",
        listenLink: "https://open.spotify.com/track/6kkwzB6hXLIONkEk9JciA6",
        moods: ["calm", "chill"],
    },
    {
        title: "River Flows In You",
        artist: "Yiruma",
        listenLink: "https://open.spotify.com/track/64rL48E6xWkKDauZIQP2v0",
        moods: ["calm", "chill", "sad"],
    },
    {
        title: "Location",
        artist: "Khalid",
        listenLink: "https://open.spotify.com/track/152lZdxL1OR0ZMW6KquMTS",
        moods: ["chill", "calm"],
    },
    {
        title: "Sunset Lover",
        artist: "Petit Biscuit",
        listenLink: "https://open.spotify.com/track/0hNduWmlWmEmuwEFcYvRu1",
        moods: ["chill", "happy"],
    },

    // Motivated
    {
        title: "Stronger",
        artist: "Kanye West",
        listenLink: "https://open.spotify.com/track/4fzsfWzRhpQ7CaLfXAoOFp",
        moods: ["motivated", "energetic"],
    },
    {
        title: "Hall of Fame",
        artist: "The Script ft. will.i.am",
        listenLink: "https://open.spotify.com/track/6kK2pIKlX7CIWld2pb0qvi",
        moods: ["motivated", "courageous"],
    },

    // Romantic
    {
        title: "All of Me",
        artist: "John Legend",
        listenLink: "https://open.spotify.com/track/4kLLWz7srcuLKA7Et40PQR",
        moods: ["romantic", "calm", "happy"],
    },
    {
        title: "Perfect",
        artist: "Ed Sheeran",
        listenLink: "https://open.spotify.com/track/0tgVpDi06FyKpA1z0VMD4v",
        moods: ["romantic", "calm"],
    },
    {
        title: "Just the Way You Are",
        artist: "Bruno Mars",
        listenLink: "https://open.spotify.com/track/7BqBn9nXdNMYCN969JVzJr",
        moods: ["romantic", "happy"],
    },
    // Angry
    {
        title: "Break Stuff",
        artist: "Limp Bizkit",
        listenLink: "https://open.spotify.com/track/5cZqsjVs6MevCnAkasbEOX",
        moods: ["angry", "energetic"]
    },
    {
        title: "Killing In The Name",
        artist: "Rage Against The Machine",
        listenLink: "https://open.spotify.com/track/59WN2psjkt1tyaxjspN8fp",
        moods: ["angry", "energetic", "motivated"]
    }
]

export const recommendedMoods = [
    { id: "happy", label: "Happy", emoji: "😊", color: "bg-yellow-400/20 text-yellow-600 border-yellow-400" },
    { id: "sad", label: "Sad", emoji: "😢", color: "bg-blue-400/20 text-blue-600 border-blue-400" },
    { id: "energetic", label: "Energetic", emoji: "⚡", color: "bg-orange-400/20 text-orange-600 border-orange-400" },
    { id: "calm", label: "Calm", emoji: "😌", color: "bg-teal-400/20 text-teal-600 border-teal-400" },
    { id: "motivated", label: "Motivated", emoji: "💪", color: "bg-red-400/20 text-red-600 border-red-400" },
    { id: "romantic", label: "Romantic", emoji: "🥰", color: "bg-pink-400/20 text-pink-600 border-pink-400" },
    { id: "chill", label: "Chill", emoji: "😎", color: "bg-purple-400/20 text-purple-600 border-purple-400" },
    { id: "angry", label: "Angry", emoji: "😡", color: "bg-rose-900/20 text-rose-800 border-rose-900" },
]
