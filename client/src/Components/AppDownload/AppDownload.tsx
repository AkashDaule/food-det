import React from 'react';
import './AppDownload.css';
import { assets } from '../../assets/assets';

const AppDownload: React.FC = () => {
  // Google Play Store URL - Replace with your actual app URL
  const googlePlayUrl = 'https://play.google.com/store/apps';
  
  // iOS App Store URL - Replace with your actual app URL
  const appStoreUrl = 'https://apps.apple.com';

  return (
    <div className="app-download" id="app-download">
      <p>
        For Better Experience Download <br />
        Tomato App
      </p>
      <div className="app-download-platforms">
        <a
          href={googlePlayUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Download on Google Play"
        >
          <img src={assets.play_store} alt="Get it on Google Play" />
        </a>
        <a
          href={appStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Download on App Store"
        >
          <img src={assets.app_store} alt="Download on the App Store" />
        </a>
      </div>
    </div>
  );
};

export default AppDownload;
