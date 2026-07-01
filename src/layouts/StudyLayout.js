import { Outlet } from "react-router-dom";

import Header from "../components/Header";
import GlobalAudioBar from "../components/GlobalAudioBar";
import AudioNavigationSync from "../components/AudioNavigationSync";

export default function StudyLayout() {
  return (
    <>
      <Header />
      <AudioNavigationSync />
      <Outlet />
      <GlobalAudioBar />
    </>
  );
}
