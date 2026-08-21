function Loading() {
    return (
        <div className="flex items-center gap-3 py-10">

            <div className="h-5 w-5 animate-spin rounded-full border-2 border-black border-t-transparent"></div>

            <span className="text-gray-600">
                AI is planning your event...
            </span>

        </div>
    );
}

export default Loading;