import * as clay from './public-api';

describe('@brajesh31-dev/sketchdeck-studio entry point', () => {
  it('exports the page spec and board formats, the renderer, the board and boardToSpec', () => {
    // BOARD_SURFACE (F-002-T05, deliberate): a host drawing a SketchDeck Studio board file on Bricks' board surface needs its version.
    expect(Object.keys(clay).sort()).toEqual([
      'BOARD_SURFACE',
      'ClayBoard',
      'ClaySpecRenderer',
      'PAGE_SPEC_LIMITS',
      'applyBoardFileOps',
      'boardToSpec',
      'checkRenderable',
      'parseBoardFile',
      'serializeBoardFile',
      'validateBoardFile',
      'validatePageSpec',
    ]);
  });
});
