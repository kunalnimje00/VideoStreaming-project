
import Container from "../Container/Container";
import VideoCard from "./VideoCard";

function VideoGrid({ videos = [] }) {

    if (videos.length === 0) {
        return (
            <div className="w-full py-16 text-center">
                <Container>
                    <h2 className="text-xl font-semibold text-slate-700">
                        No videos available
                    </h2>
                    <p className="mt-2 text-sm text-slate-500">
                        Videos will appear here once they are uploaded.
                    </p>
                </Container>
            </div>
        );
    }

    return (
        <div className="w-full py-6">
            <Container>
                <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                    {videos.map((video) => (
                        <VideoCard
                            key={video._id || video.id}
                            {...video}
                        />
                    ))}
                </div>
            </Container>
        </div>
    );
}

export default VideoGrid;
