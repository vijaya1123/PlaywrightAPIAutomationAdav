import {test,expect} from '@playwright/test'
import { PhotosApiService } from '../../src/services';
import { PhotosResponse } from '../../src/models';
import { assertStatusCode } from '../../src/utils';
import { request } from 'http';

/**
 * Tests for GET /todos and GET /todos/{id} endpoints.
 * Covers: list todos, single todo, filter by user, and not found.
 * //albumId chnge rarely
 * id unique 
 */
test.describe('@album Get Photos @photos @get', ()=>{
    let photoSerice:PhotosApiService

test.beforeEach(async({request})=>{
    photoSerice=new PhotosApiService(request)
  });

  test("Get /photos return list of  todos @smok", async()=>{
    //act
    const response= await photoSerice.getPhotos();

    //Assert
    assertStatusCode(response,200)

    const photos:PhotosResponse[]= await response.json();
    expect(photos).toHaveLength(5000)
    for(const photo of photos){
        expect(photo.id).toBeGreaterThan(0)
        expect(photo.albumId).toBeGreaterThan(0)
        expect(photo.title).toBeTruthy();

    }
  });

  test("GET /photos/1 returns a single photo @smoke", async () => {
    // Arrange
    const albumid = 1;

    // Act
    const response = await photoSerice.getPhotosById(albumid);

    // Assert
    assertStatusCode(response, 200);

    const photo: PhotosResponse = await response.json();
    expect(photo.id).toBe(albumid);
    expect(photo.albumId).toBeGreaterThan(0);
    expect(photo.title).toBeTruthy();
  });

  test("GET /photos?albumId=1 returns only photos for user 1", async () => {
    // Arrange
    const albumId = 1;

    // Act
    const response = await photoSerice.getPhotosByalbumId(albumId);

    // Assert
    assertStatusCode(response, 200);

    const photos: PhotosResponse[] = await response.json();
    expect(photos.length).toBeGreaterThan(0);
    for (const photo of photos) {
      expect(photo.albumId).toBe(albumId);
    }
  });

  test("GET /photos/5001 returns 404 for non-existent todo @negative", async () => {
    // Act
    const response = await photoSerice.getPhotosById(5001);

    // Assert
    assertStatusCode(response, 404);
  });

  test("GET /photos contains both completed and incomplete items", async () => {
    // Act
    const response = await photoSerice.getPhotos();

    // Assert
    assertStatusCode(response, 200);

    const todos: PhotosResponse[] = await response.json();
    /*
    const hasCompleted = todos.some((t) => t.completed === true);
    const hasIncomplete = todos.some((t) => t.completed === false);
    expect(hasCompleted).toBe(true);
    expect(hasIncomplete).toBe(true);
    */
  });
});
