import Phaser from 'phaser';
import { makeFxTextures } from '../art/fx';
import { makeLabTextures } from '../art/lab';
import { generateAllBaseParts } from '../art/textures';
import { getState } from '../game/session';
import { Audio } from '../systems/audio';
import { hideLoader } from '../systems/dom';
import { Platform } from '../systems/platform';
import { makeIcons } from '../ui/uitex';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  create() {
    makeFxTextures(this);
    makeLabTextures(this);
    makeIcons(this);
    generateAllBaseParts(this);
    const st = getState();
    Audio.musicOn = st.d.music;
    Audio.sfxOn = st.d.sfx;
    Audio.setPlatformMuted(Platform.sdkMuted);
    Platform.onMuteChange((m) => Audio.setPlatformMuted(m));
    Platform.onAd((running) => Audio.setAdMuted(running));
    hideLoader();
    const gallery = import.meta.env.DEV && new URLSearchParams(location.search).has('gallery');
    this.scene.start(gallery ? 'Gallery' : 'Title');
  }
}
