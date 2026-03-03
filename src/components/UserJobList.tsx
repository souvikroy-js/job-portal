"use client";

import { formatDistanceToNow } from "date-fns";
import {
  MapPin,
  Clock,
  BookmarkPlus,
  ChevronRight,
  CheckCircle2,
  Building2,
  IndianRupeeIcon,
} from "lucide-react";

import { Separator } from "./shadcnui/separator";
import { Button } from "./shadcnui/button";
import Link from "next/link";
import { Badge } from "./shadcnui/badge";
import { JobType } from "../../generated/prisma/enums";
import { useRouter } from "next/navigation";

type UserJobListProps = {
  session: {
    id: string;
    userId: string;
    expiresAt: Date;
    token: string;
    ipAddress?: string | null;
    userAgent?: string | null;
  } | null;

  job: {
    title: string;
    id: string;
    company: string;
    location: string;
    salary: number;
    jobType: JobType;
    createdAt: Date;
    isVerified?: boolean;
  };
};

const UserJobList = ({
  session,
  job: {
    id,
    title,
    company,
    location,
    salary,
    createdAt,
    jobType,
    isVerified = true,
  },
}: UserJobListProps) => {
  const { push } = useRouter();

  const initials = company
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleApply = () => {
    if (session) push(`/user/apply/${id}`);
    if (!session) push(`/auth/login?callbackURL=/user/apply/${id}`);
  };

  return (
    <div className="w-full max-w-2xl">
      <div className="border-border bg-card relative overflow-hidden rounded-lg border transition-all duration-200">
        {/* Blue left accent bar */}
        <div className="absolute inset-y-0 left-0 w-0.75 bg-blue-600" />

        <div className="flex items-stretch">
          {/* ── Left section ── */}
          <div className="flex flex-1 flex-col gap-3 px-6 py-5">
            {/* Company row */}
            <div className="flex items-center gap-2">
              <div className="bg-muted text-muted-foreground flex h-8 w-8 items-center justify-center rounded text-[11px] font-bold select-none">
                {initials}
              </div>
              <span className="text-muted-foreground text-[13px] font-semibold">
                {company}
              </span>
              {isVerified && (
                <CheckCircle2 className="h-3.5 w-3.5 text-blue-500" />
              )}
            </div>

            {/* Title */}
            <h2 className="text-card-foreground text-[17px] leading-snug font-bold tracking-tight">
              {title}
            </h2>

            {/* Meta pills */}
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="outline"
                className="text-muted-foreground rounded-sm px-2.5 py-1 text-[11px] font-medium">
                {jobType}
              </Badge>
            </div>

            {/* Info row */}
            <div className="text-muted-foreground flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px]">
              <span className="flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5" />
                {company}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                {location}
              </span>
              <span className="flex items-center gap-1.5">
                <IndianRupeeIcon className="h-3.5 w-3.5" />₹{salary}/month
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {formatDistanceToNow(new Date(createdAt), { addSuffix: true })}
              </span>
            </div>
          </div>

          {/* ── Right divider + actions ── */}
          <Separator
            orientation="vertical"
            className="self-stretch"
          />

          <div className="bg-muted/40 flex flex-col items-center justify-between px-5 py-5">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Save job"
              className="text-muted-foreground dark:hover:bg-muted h-9 w-9 hover:bg-white hover:text-blue-500 hover:shadow-sm">
              <BookmarkPlus className="h-5 w-5" />
            </Button>

            <div className="flex flex-col items-center gap-2">
              <Button
                onClick={handleApply}
                size="sm"
                className="cursor-pointer bg-blue-600 px-4 text-[13px] font-semibold text-white shadow-sm transition-all duration-150 hover:bg-blue-700 active:scale-95">
                Apply
                <ChevronRight className="ml-1 h-3.5 w-3.5 animate-ping" />
              </Button>
              <Link
                href={`/job/${id}`}
                className="text-muted-foreground text-[11px] font-medium underline-offset-2 transition-colors hover:text-blue-600 hover:underline">
                View details
              </Link>
            </div>
          </div>
        </div>

        {/* ── Bottom status bar ── */}
        <div className="bg-muted/40 border-border flex items-center justify-between border-t px-6 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="animate-caret-blink h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span className="text-muted-foreground text-[11px]">
              Actively reviewing applications
            </span>
          </div>
          <span className="text-muted-foreground text-[11px]">
            Job ID:{" "}
            <span className="text-foreground/60 font-mono">
              {id.slice(0, 8).toUpperCase()}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default UserJobList;
