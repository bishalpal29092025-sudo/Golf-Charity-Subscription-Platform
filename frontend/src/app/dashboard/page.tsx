"use client";

import { useState, useEffect } from "react";
import { Target, Trophy, Heart, CheckCircle2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function DashboardPage() {
  const [scoreInput, setScoreInput] = useState<number | "">("");
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [scores, setScores] = useState<any[]>([]);
  const [editing, setEditing] = useState(false);
  const [newUsername, setNewUsername] = useState("");
  const [leaderboard, setLeaderboard] = useState<any[]>([]);

  // 🔐 AUTH CHECK
  useEffect(() => {
    async function checkUser() {
      const { data } = await supabase.auth.getSession();
      const user = data.session?.user;

      if (!user) {
        window.location.href = "/login";
        return;
      }

      // 🔥 CHECK IF PROFILE EXISTS
      const { data: profileData } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();

      if (!profileData) {
        const username =
          user.user_metadata?.username || user.email?.split("@")[0];

        const { data: newProfile } = await supabase
          .from("profiles")
          .insert([
            {
              id: user.id,
              email: user.email,
              username,
            },
          ])
          .select()
          .single();

        setProfile(newProfile); // ✅ IMPORTANT
      } else {
        setProfile(profileData); // ✅ IMPORTANT
      }

      setUser(user);
    }

    async function init() {
      await checkUser();
      await fetchScores();
      await fetchLeaderboard();
    }

    init();
  }, []);

  async function fetchLeaderboard() {
    const { data, error } = await supabase
      .from("leaderboard")
      .select("*")
      .order("avg_score", { ascending: false });

    if (!error && data) {
      setLeaderboard(data);
    }
  }

  // 🔓 LOGOUT
  async function handleLogout() {
    await supabase.auth.signOut();
    window.location.href = "/login";
  }

  async function handleSaveScore() {
    if (!scoreInput) return;

    const { data } = await supabase.auth.getSession();
    const user = data.session?.user;

    if (!user) return;

    const { error } = await supabase.from("scores").insert([
      {
        user_id: user.id,
        score: scoreInput,
      },
    ]);

    if (error) {
      alert("Error saving score");
      console.error(error);
    } else {
      alert("Score saved!");
      fetchScores(); // refresh list
      setScoreInput("");
      
    }
  }

  async function handleUpdateUsername() {
    if (!newUsername.trim()) return;

    const { data } = await supabase.auth.getSession();
    const user = data.session?.user;

    if (!user) return;

    const { error } = await supabase
      .from("profiles")
      .update({ username: newUsername })
      .eq("id", user.id);

    if (error) {
      alert("Update failed");
    } else {
      setProfile((prev: any) => ({
        ...prev,
        username: newUsername,
      }));
      setEditing(false);
    }
  }

  async function fetchScores() {
    const { data } = await supabase.auth.getSession();
    const user = data.session?.user;

    if (!user) return;

    const { data: scoresData, error } = await supabase
      .from("scores")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(5);

    if (!error && scoresData) {
      setScores(scoresData);
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">
              Welcome back, {profile?.username?.split(" ")[0] || "User"}.
            </h1>
            <p className="text-zinc-400 mt-1">
              Here's your latest performance and impact summary.
            </p>
          </div>
          <div className="mt-3">
            {!editing ? (
              <button
                onClick={() => {
                  setEditing(true);
                  setNewUsername(profile?.username || "");
                }}
                className="text-sm text-emerald-400 hover:underline"
              >
                Edit Username
              </button>
            ) : (
              <div className="flex gap-2 mt-2">
                <input
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  className="bg-zinc-900 border border-white/10 px-3 py-2 rounded-lg text-white"
                />

                <button
                  onClick={handleUpdateUsername}
                  className="bg-emerald-600 px-3 py-2 rounded-lg"
                >
                  Save
                </button>

                <button
                  onClick={() => setEditing(false)}
                  className="text-zinc-400"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            {/* Subscription badge */}
            <div className="flex items-center gap-3 bg-zinc-900/50 border border-emerald-500/20 px-4 py-2 rounded-full">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-sm font-medium text-emerald-400">
                Subscription Active
              </span>
            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-lg text-sm"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Top Stats */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="glass p-6 rounded-2xl relative overflow-hidden">
            <div className="absolute right-0 top-0 w-24 h-24 bg-emerald-500/10 blur-2xl rounded-full"></div>
            <div className="flex items-center gap-3 mb-4 text-emerald-500">
              <Target size={20} />
              <h2 className="font-semibold text-white">Current Average</h2>
            </div>
            <div className="text-4xl font-bold text-white">
              {scores.length
                ? (
                    scores.reduce((acc, s) => acc + s.score, 0) / scores.length
                  ).toFixed(1)
                : "0.0"}
            </div>
            <p className="text-zinc-400 text-sm mt-2">
              Based on your 5 retained scores
            </p>
          </div>

          <div className="glass p-6 rounded-2xl relative overflow-hidden">
            <div className="absolute right-0 top-0 w-24 h-24 bg-blue-500/10 blur-2xl rounded-full"></div>
            <div className="flex items-center gap-3 mb-4 text-blue-500">
              <Trophy size={20} />
              <h2 className="font-semibold text-white">Prize Pool Matches</h2>
            </div>
            <div className="text-4xl font-bold text-white">0</div>
            <p className="text-zinc-400 text-sm mt-2">
              No winning matches this month
            </p>
          </div>

          <div className="glass p-6 rounded-2xl relative overflow-hidden">
            <div className="absolute right-0 top-0 w-24 h-24 bg-pink-500/10 blur-2xl rounded-full"></div>
            <div className="flex items-center gap-3 mb-4 text-pink-500">
              <Heart size={20} />
              <h2 className="font-semibold text-white">Charity Impact</h2>
            </div>
            <div className="text-4xl font-bold text-white">$45.00</div>
            <p className="text-zinc-400 text-sm mt-2">
              Donated to Red Cross (15%)
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Scores */}
          <div className="md:col-span-2 space-y-6">
            <div className="glass p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">
                  Your Recent Scores
                </h3>
                <span className="text-xs font-medium text-zinc-500">
                  MAX 5 RECORDS
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {scores.map((s, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center p-4 bg-zinc-900/50 border border-white/5 rounded-xl"
                  >
                    <span className="text-zinc-400 text-sm">
                      {new Date(s.created_at).toLocaleDateString()}
                    </span>

                    <span className="text-white font-mono text-lg">
                      {s.score} pts
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Submit score */}
            <div className="glass p-6 rounded-2xl border-emerald-500/20">
              <h3 className="text-lg font-bold text-white mb-2">
                Submit New Score
              </h3>

              <div className="flex gap-4">
                <input
                  type="number"
                  min="1"
                  max="45"
                  placeholder="Enter score"
                  value={scoreInput}
                  onChange={(e) => setScoreInput(Number(e.target.value))}
                  className="bg-zinc-900 border border-white/10 text-white rounded-xl px-4 py-3 flex-1"
                />

                <button
                  onClick={handleSaveScore}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 rounded-xl"
                >
                  Save
                </button>
              </div>
            </div>

            {/* 🏆 Leaderboard */}
            <div className="glass p-6 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-4">
                🏆 Leaderboard
              </h3>

              <div className="space-y-3">
                {leaderboard.map((u, i) => {
                  const isMe = u.user_id === user?.id;

                  const rankStyle =
                    i === 0
                      ? "bg-yellow-500/10 border border-yellow-500"
                      : i === 1
                        ? "bg-gray-400/10 border border-gray-400"
                        : i === 2
                          ? "bg-orange-500/10 border border-orange-500"
                          : "bg-zinc-900/50 border border-white/5";

                  return (
                    <div
                      key={i}
                      className={`flex justify-between items-center p-3 rounded-xl ${rankStyle} ${
                        isMe ? "ring-2 ring-emerald-500" : ""
                      } transition-all duration-300`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-lg">
                          {i === 0
                            ? "🥇"
                            : i === 1
                              ? "🥈"
                              : i === 2
                                ? "🥉"
                                : `#${i + 1}`}
                        </span>

                        <span className="text-white">
                          {u.username} {isMe && "(You)"}
                        </span>
                      </div>

                      <span className="text-zinc-300 font-mono">
                        {Number(u.avg_score).toFixed(1)} pts
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="glass p-6 rounded-2xl">
              <h3 className="text-lg font-bold text-white mb-4">
                Upcoming Draw
              </h3>

              <div className="bg-zinc-900/50 p-4 rounded-xl text-center mb-4">
                <p className="text-zinc-400 text-xs">MAY JACKPOT</p>
                <p className="text-3xl font-bold text-emerald-400">$12,450</p>
              </div>

              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm text-zinc-300">
                  <CheckCircle2 size={16} className="text-emerald-500" />5
                  matches: 40%
                </li>
                <li className="flex items-start gap-2 text-sm text-zinc-300">
                  <CheckCircle2 size={16} className="text-emerald-500" />4
                  matches: 35%
                </li>
                <li className="flex items-start gap-2 text-sm text-zinc-300">
                  <CheckCircle2 size={16} className="text-emerald-500" />3
                  matches: 25%
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
