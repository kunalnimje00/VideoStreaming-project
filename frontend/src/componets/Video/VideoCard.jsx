
import { Avatar } from "../common";
import { Link } from "react-router-dom";

function getDaysSince(createdDate) {
    const start = new Date(createdDate);
    const today = new Date();
    const diffInMs = today - start;
    const msPerDay = 1000 * 60 * 60 * 24;
    return Math.floor(diffInMs / msPerDay);
}

function formatUploadDate(createdDate) {
    const days = getDaysSince(createdDate);

    if (days === 0) return "Today";
    if (days === 1) return "1 day ago";
    if (days < 7) return `${days} days ago`;
    if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
    if (days < 365) return `${Math.floor(days / 30)} months ago`;

    return `${Math.floor(days / 365)} years ago`;
}

function VideoCard({
    _id,
    title,
    duration,
    thumbnail,
    views,
    owner,
    createdAt,
}) {
    const minutes = Math.floor(duration / 60);
    const seconds = Math.floor(duration % 60);
    const formatted = `${minutes}:${seconds.toString().padStart(2, "0")}`;

    return (
        <Link to={`/watch/${_id}`} className="block w-full">
            <div className="overflow-hidden rounded-xl bg-white">

                {/* Thumbnail */}
                <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-slate-200">
                    {thumbnail && (
                        <img
                            src={thumbnail}
                            alt={title}
                            className="h-full w-full object-cover"
                        />
                    )}

                    <span className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-1 text-xs font-medium text-white">
                        {formatted}
                    </span>
                </div>

                {/* Video Details */}
                <div className="mt-3 flex gap-3">
                    <div className="shrink-0">
                        <Avatar
                            src={owner?.avatar}
                            alt={owner?.username}
                            size="md"
                        />
                    </div>

                    <div className="min-w-0 flex-1">
                        <h2 className="line-clamp-2 text-sm font-semibold leading-5 text-slate-900">
                            {title}
                        </h2>

                        <p className="mt-1 truncate text-sm text-slate-500">
                            {owner?.username}
                        </p>

                        <div className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                            <span>{views} views</span>
                            <span>·</span>
                            <span>{formatUploadDate(createdAt)}</span>
                        </div>
                    </div>
                </div>

            </div>
        </Link>
    );
}

export default VideoCard;
