"use client";

import { formatDistanceToNow } from "date-fns";
import { useRouter } from "next/navigation";
import {
  MapPin,
  Clock,
  Building2,
  Briefcase,
  ChevronRight,
  CheckCircle2,
  ArrowLeft,
  IndianRupeeIcon,
} from "lucide-react";
import { JobType } from "../../generated/prisma/client";
import { Button } from "./shadcnui/button";
import { Badge } from "./shadcnui/badge";
import { Separator } from "./shadcnui/separator";
import { cn } from "@/lib/utils";

type UserJobListProps = {
  session: {
    id: string;
    userId: string;
    expiresAt: Date;
    token: string;
    ipAddress?: string | null;
    userAgent?: string | null;
  } | null;

  jobDetails: {
    id: string;
    title: string;
    company: string;
    location: string;
    salary: number;
    jobType: JobType;
    createdAt: Date;
    isActive: boolean;
  };
};

const UserJobCardById = ({
  session,
  jobDetails: {
    id,
    title,
    company,
    location,
    salary,
    jobType,
    createdAt,
    isActive,
  },
}: UserJobListProps) => {
  const { push, back } = useRouter();

  const handleApply = () => {
    if (session) {
      push(`/user/apply/${id}`);
    } else {
      push(`/auth/login?callbackURL=/user/apply/${id}`);
    }
  };

  const initials = company
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="mx-auto w-full max-w-2xl">
      {/* Back button */}
      <button
        onClick={() => back()}
        className="text-muted-foreground mb-4 flex cursor-pointer items-center gap-1.5 text-[13px] font-medium transition-colors hover:text-blue-600">
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to listings
      </button>

      <div className="border-border bg-card relative overflow-hidden rounded-lg border">
        {/* Blue left accent bar */}
        <div className="absolute inset-y-0 left-0 w-0.75 bg-blue-600" />

        {/* ── Header ── */}
        <div className="flex items-start justify-between px-6 pt-6 pb-4">
          <div className="flex items-center gap-3">
            {/* Avatar */}
            <div className="bg-muted text-muted-foreground flex h-12 w-12 items-center justify-center rounded-md text-[14px] font-bold select-none">
              {initials}
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground text-[13px] font-semibold">
                  {company}
                </span>
                <CheckCircle2 className="h-3.5 w-3.5 text-blue-500" />
              </div>
              <h1 className="text-card-foreground text-[22px] leading-snug font-bold tracking-tight">
                {title}
              </h1>
            </div>
          </div>

          {/* Posted time */}
          <span className="text-muted-foreground mt-1 flex shrink-0 items-center gap-1.5 text-[12px]">
            <Clock className="h-3.5 w-3.5" />
            {formatDistanceToNow(new Date(createdAt), {
              addSuffix: true,
              includeSeconds: true,
            })}
          </span>
        </div>

        {/* ── Tags ── */}
        <div className="flex flex-wrap items-center gap-2 px-6 pb-4">
          <Badge
            variant="outline"
            className="text-muted-foreground rounded-sm px-2.5 py-1 text-[11px] font-medium">
            {jobType}
          </Badge>
          <Badge
            variant="outline"
            className="text-muted-foreground rounded-sm px-2.5 py-1 text-[11px] font-medium">
            Engineering
          </Badge>
        </div>

        <Separator />

        {/* ── Detail rows ── */}
        <div className="grid grid-cols-1 gap-4 px-6 py-5 sm:grid-cols-2">
          <div className="flex gap-3">
            <div className="bg-muted text-muted-foreground flex h-8 w-8 shrink-0 items-center justify-center rounded-md">
              <Building2 className="h-4 w-4" />
            </div>

            <div className="flex flex-col">
              <span className="text-muted-foreground text-[11px] font-semibold tracking-wider uppercase">
                Company
              </span>
              <span className="text-card-foreground text-[14px] font-semibold">
                {company}
              </span>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="bg-muted text-muted-foreground flex h-8 w-8 shrink-0 items-center justify-center rounded-md">
              <MapPin className="h-4 w-4" />
            </div>

            <div className="flex flex-col">
              <span className="text-muted-foreground text-[11px] font-semibold tracking-wider uppercase">
                Location
              </span>
              <span className="text-card-foreground text-[14px] font-semibold">
                {location}
              </span>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="bg-muted text-muted-foreground flex h-8 w-8 shrink-0 items-center justify-center rounded-md">
              <IndianRupeeIcon className="h-4 w-4" />
            </div>

            <div className="flex flex-col">
              <span className="text-muted-foreground text-[11px] font-semibold tracking-wider uppercase">
                Salary
              </span>
              <span className="text-card-foreground text-[14px] font-semibold">
                ₹{salary} / month
              </span>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="bg-muted text-muted-foreground flex h-8 w-8 shrink-0 items-center justify-center rounded-md">
              <Briefcase className="h-4 w-4" />
            </div>

            <div className="flex flex-col">
              <span className="text-muted-foreground text-[11px] font-semibold tracking-wider uppercase">
                Job Type
              </span>
              <span className="text-card-foreground text-[14px] font-semibold">
                {jobType}
              </span>
            </div>
          </div>
        </div>

        <Separator />

        {/* ── Footer / CTA ── */}
        <div className="bg-muted/40 flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                isActive ? "bg-emerald-500" : "bg-muted-foreground/30",
              )}
            />
            <span className="text-muted-foreground text-[11px]">
              {isActive ?
                "Actively reviewing applications"
              : "No longer accepting applications"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-muted-foreground text-[11px]">
              Job ID:{" "}
              <span className="text-foreground/60 font-mono">
                {id.slice(0, 8).toUpperCase()}
              </span>
            </span>

            <Button
              onClick={handleApply}
              disabled={!isActive}
              className={`flex items-center gap-1 rounded-md px-4 py-2 text-[13px] font-semibold text-white shadow-sm transition-all duration-150 active:scale-95 ${isActive ? "bg-blue-600 hover:bg-blue-700" : "bg-muted text-muted-foreground cursor-not-allowed"}`}>
              Apply Now
              <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserJobCardById;
