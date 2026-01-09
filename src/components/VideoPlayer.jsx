import React from 'react';
import ReactPlayer from 'react-player';

const VideoPlayer = ({ url, title }) => {
    return (
        <div className="glass-panel" style={{ overflow: 'hidden', padding: 0 }}>
            <div style={{ position: 'relative', paddingTop: '56.25%' /* 16:9 Aspect Ratio */ }}>
                <ReactPlayer
                    url={url}
                    width="100%"
                    height="100%"
                    style={{ position: 'absolute', top: 0, left: 0 }}
                    controls={true}
                    config={{
                        youtube: {
                            playerVars: { showinfo: 1 }
                        }
                    }}
                />
            </div>
            <div style={{ padding: '1.5rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '700', margin: 0 }}>{title}</h2>
            </div>
        </div>
    );
};

export default VideoPlayer;
