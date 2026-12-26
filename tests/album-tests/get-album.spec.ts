import {test,expect} from '@playwright/test'
import { AlbumsApiService } from '../../src/services';
import { AlbumsResponse } from '../../src/models';
import { assertStatusCode } from '../../src/utils';



/**
 * Tests for GET /album and GET /albums/{id} endpoints.
 * Covers: list albums, single album, filter by userId, and not found.
 *    "userId": 1, rarely change
    "id": 1, unique
 */
test.describe("@album Get Albums @albums @get", () => {
  let albumService: AlbumsApiService;

  test.beforeEach(async ({ request }) => {
    albumService = new AlbumsApiService(request);
  });

  test("@album GET /albums returns list of 200 albums @smoke", async () => {
    // Act
   const response = await albumService.getAlbums();

    // Assert
    assertStatusCode(response, 200);

    const albums: AlbumsResponse[] = await response.json();
    expect(albums).toHaveLength(100);
    for (const album of albums) {
      expect(album.id).toBeGreaterThan(0);
      expect(album.userId).toBeGreaterThan(0);
      expect(album.title).toBeTruthy();
    }
  });

  test("GET /albums/1 returns a single album @smoke", async () => {
    // Arrange
    const albumId = 1;

    // Act
    const response = await albumService.getAlbumsById(albumId);

    // Assert
    assertStatusCode(response, 200);

    const album: AlbumsResponse = await response.json();
    expect(album.id).toBe(albumId);
    expect(album.userId).toBeGreaterThan(0);
    expect(album.title).toBeTruthy();
  });

  test("GET /albums?userId=1 returns only albums for user 1", async () => {
    // Arrange
    const userId = 1;

    // Act
    const response = await albumService.getAlbumsByUserId(userId);

    // Assert
    assertStatusCode(response, 200);

    const albums: AlbumsResponse[] = await response.json();
    expect(albums.length).toBeGreaterThan(0);
    for (const album of albums) {
      expect(album.userId).toBe(userId);
    }
  });

  test("GET /albums/999 returns 404 for non-existent todo @negative", async () => {
    // Act
    const response = await albumService.getAlbumsById(999);

    // Assert
    assertStatusCode(response, 404);
  });

});
