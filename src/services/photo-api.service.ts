import  {APIRequestContext, APIResponse} from '@playwright/test'
import {logger} from "../base"


/**
 * Service layer for photos API operations (JSONPlaceholder /todos).
 */
export class PhotosApiService {
    private readonly request:APIRequestContext

    constructor(request:APIRequestContext){
        this.request= request;
    }

  /**
   * GET /photos — Retrieve all albums.
   */
  async getPhotos():Promise<APIResponse>{
    logger.info("GET/photos")
    return await this.request.get("/photos")
  }

  /**
   * GET /photos/{id} — Retrieve a single todo by ID.
   */

  async  getPhotosById(id:number):Promise<APIResponse>{
    logger.info(`GET /photos/${id}`);
    return await this.request.get(`/photos/${id}`)
  }

  /**
   * GET /photos?albumId={albumId} — Retrieve todos filtered by albumid.
   */
  async getPhotosByalbumId(albumId: number): Promise<APIResponse> {
    logger.info(`GET /photos?albumId=${albumId}`);
    return await this.request.get(`/photos?albumId=${albumId}`);
  }
}
