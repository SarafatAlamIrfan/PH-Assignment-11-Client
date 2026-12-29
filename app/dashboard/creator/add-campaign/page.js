"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import PageHeader from "@/components/ui/PageHeader";
import ImageUpload from "@/components/ui/ImageUpload";
import { CATEGORIES } from "@/lib/constants";

const today = () => new Date().toISOString().slice(0, 10);

const empty = {
  title: "",
  story: "",
  category: "",
  funding_goal: "",
  minimum_contribution: "",
  deadline: "",
  reward_info: "",
  image: "",
};

function FieldError({ errors, name }) {
  if (!errors[name]) return null;
  return <span className="mt-1 block text-xs text-clay">{errors[name]}</span>;
}

export default function AddCampaign() {
  const router = useRouter();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: "" }));
  }

  function validate() {
    const e = {};
    const goal = Number(form.funding_goal);
    const min = Number(form.minimum_contribution);
    if (form.title.trim().length < 8) e.title = "Give your campaign a clear title (8+ characters)";
    if (form.story.trim().length < 60) e.story = "Tell the story in at least 60 characters";
    if (!form.category) e.category = "Choose a category";
    if (!Number.isInteger(goal) || goal < 100) e.funding_goal = "Goal must be a whole number of at least 100";
    if (!Number.isInteger(min) || min < 1) e.minimum_contribution = "Minimum must be at least 1 credit";
    else if (goal && min > goal) e.minimum_contribution = "Minimum cannot be more than the goal";
    if (!form.deadline || form.deadline < today()) e.deadline = "Pick today or a later date";
    if (!form.reward_info.trim()) e.reward_info = "Tell supporters what they receive";
    if (!form.image) e.image = "Add a cover image";
    return e;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      toast.error("Please fix the highlighted fields");
      return;
    }
    setBusy(true);
    try {
      await api("/campaigns", {
        method: "POST",
        body: {
          ...form,
          funding_goal: Number(form.funding_goal),
          minimum_contribution: Number(form.minimum_contribution),
        },
      });
      toast.success("Campaign submitted! It goes live after admin approval.");
      router.push("/dashboard/creator/campaigns");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  }

  const field = (name) => `input input-bordered w-full ${errors[name] ? "input-error" : ""}`;

  return (
    <>
      <PageHeader title="Add a new campaign" text="New campaigns are saved as pending and go live once an admin approves them." />

      <form onSubmit={handleSubmit} noValidate className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-4 rounded-box border border-mist bg-white p-5 sm:p-6">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">Campaign title <span className="text-clay">*</span></span>
            <input className={field("title")} placeholder="Help us build a solar-powered water pump" value={form.title} onChange={(e) => update("title", e.target.value)} />
            <FieldError errors={errors} name="title" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">Campaign story <span className="text-clay">*</span></span>
            <textarea
              className={`textarea textarea-bordered w-full ${errors.story ? "textarea-error" : ""}`}
              rows={8}
              placeholder="Who is this for, what will the money do, and why now?"
              value={form.story}
              onChange={(e) => update("story", e.target.value)}
            />
            <span className="mt-1 block text-xs text-ink/50">{form.story.trim().length} characters</span>
            <FieldError errors={errors} name="story" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">Reward info <span className="text-clay">*</span></span>
            <textarea
              className={`textarea textarea-bordered w-full ${errors.reward_info ? "textarea-error" : ""}`}
              rows={3}
              placeholder="What supporters receive for pledging"
              value={form.reward_info}
              onChange={(e) => update("reward_info", e.target.value)}
            />
            <FieldError errors={errors} name="reward_info" />
          </label>
        </div>

        <div className="space-y-4 rounded-box border border-mist bg-white p-5 sm:p-6 lg:self-start">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">Category <span className="text-clay">*</span></span>
            <select className={`select select-bordered w-full ${errors.category ? "select-error" : ""}`} value={form.category} onChange={(e) => update("category", e.target.value)}>
              <option value="">Choose a category</option>
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <FieldError errors={errors} name="category" />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold">Funding goal <span className="text-clay">*</span></span>
              <input type="number" min="100" className={field("funding_goal")} placeholder="2000" value={form.funding_goal} onChange={(e) => update("funding_goal", e.target.value)} />
              <FieldError errors={errors} name="funding_goal" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold">Minimum <span className="text-clay">*</span></span>
              <input type="number" min="1" className={field("minimum_contribution")} placeholder="10" value={form.minimum_contribution} onChange={(e) => update("minimum_contribution", e.target.value)} />
              <FieldError errors={errors} name="minimum_contribution" />
            </label>
          </div>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">Deadline <span className="text-clay">*</span></span>
            <input type="date" min={today()} className={field("deadline")} value={form.deadline} onChange={(e) => update("deadline", e.target.value)} />
            <FieldError errors={errors} name="deadline" />
          </label>
          <div>
            <ImageUpload label="Cover image" required value={form.image} onChange={(url) => update("image", url)} />
            <FieldError errors={errors} name="image" />
          </div>
          <button type="submit" className="btn btn-primary w-full" disabled={busy}>
            {busy && <span className="loading loading-spinner loading-xs" />}
            Add campaign
          </button>
        </div>
      </form>
    </>
  );
}
