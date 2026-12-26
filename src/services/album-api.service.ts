import { APIRequestContext, APIResponse } from "@playwright/test";
import {logger} from "../base"

/**
 * Service layer for albums API operations (JSONPlaceholder /todos).
 */
export class AlbumsApiService {
    private readonly request:APIRequestContext

    constructor(request:APIRequestContext){
        this.request= request
    }


  /**
   * GET /albums — Retrieve all albums.
   */
  async getAlbums():Promise<APIResponse>{
    logger.info("GET/albums")
    return await this.request.get("/albums")
  }

  /**
   * GET /albums/{id} — Retrieve a single album by ID.
   */

  async  getAlbumsById(id:number):Promise<APIResponse>{
    logger.info(`GET /albums/${id}`);
    return await this.request.get(`/albums/${id}`)
  }

  /**
   * GET /albums?userId={userId} — Retrieve todos filtered by user.
   */
  async getAlbumsByUserId(userId: number): Promise<APIResponse> {
    logger.info(`GET /albums?userId=${userId}`);
    return await this.request.get(`/albums?userId=${userId}`);
  }
}
