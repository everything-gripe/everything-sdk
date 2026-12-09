import {EverythingData, Group, List, Post, User, Comment} from "./everything";

export enum UserDetail {
    Overview = 'overview',
    Submitted = 'submitted',
    Comments = 'comments',
    Upvoted = 'upvoted',
    Downvoted = 'downvoted',
    Hidden = 'hidden',
    Saved = 'saved',
    Gilded = 'gilded',
}

export enum SearchType {
    Group = 'sr',
    Post = 'link',
    User = 'user'
}

export class Unimplemented {
    readonly status: number = 400
    readonly message: string = 'Not Implemented'
}

export class ServiceOptions {
    headers?: {}
}

export type Result<T> = T | Unimplemented;

export type GetGroupResult = Result<EverythingData<Group>>;

export type GetPostResult = Result<EverythingData<Post>>;

export type GetUserResult = Result<EverythingData<User>>;

export type GetPostsResult = Result<EverythingData<List<Post>>>;

export type GetUserDetailsResult = Result<EverythingData<List<Post | Comment>>>;

export type GetNestedCommentsResult = Result<Array<EverythingData<List>>>;

export type AutocompleteResult = Result<EverythingData<List>>;

export type SearchResult = Result<EverythingData<List>>

export type Id = string;
export type Name = string;
export type Limit = number;
export type Page = string;
export type Sort = string;
export type Depth = number;
export type Query = string;

export interface GetGroupOptions {
    group: Name
}

export interface GetPostOptions {
    group: Name
    id: Id
}

export interface GetUserOptions {
    username: Name
}

export interface GetPostsOptions {
    group: Name
    limit: Limit,
    page?: Page,
    sort?: Sort,
    secondarySort?: Sort,
}

export interface GetUserDetailsOptions {
    username: Name,
    limit: Limit,
    page?: Page,
    userDetail: UserDetail
    sort?: Sort,
    secondarySort?: Sort,
}

export interface CommentIds {
    postId: Id,
    commentId?: Id
}

export interface GetNestedCommentsOptions {
    group: Name
    ids: CommentIds
    limit: Limit,
    sort?: Sort,
    secondarySort?: Sort,
    depth?: Depth
}

export interface AutocompleteOptions {
    query: Query,
    limit: Limit,
    exact?: boolean
    includeOver18?: boolean,
    searchType: SearchType.Group | [SearchType.Group, SearchType.User]
}

export interface SearchOptions {
    group?: Name,
    query: Query,
    limit: Limit,
    page?: Page,
    sort?: Sort,
    secondarySort?: Sort,
    searchType: SearchType | Array<SearchType>
    searchInGroup?: boolean
}

/** Reddit-shaped minimal success for void-like mutations. */
export class Success {
    readonly ok: true = true
}

export type VoteDirection = -1 | 0 | 1

export type SubscribeAction = 'sub' | 'unsub'

export type InboxWhere = 'inbox' | 'unread' | 'sent'

export type GetMeResult = Result<EverythingData<User>>;

export type VoteResult = Result<{ id: Id; likes: VoteDirection }>;

export type SaveResult = Result<Success>;

export type HideResult = Result<Success>;

export type SubscribeResult = Result<EverythingData<Group>>;

export type SubmitPostResult = Result<EverythingData<Post>>;

export type SubmitCommentResult = Result<EverythingData<Comment>>;

export type EditResult = Result<EverythingData<Post | Comment>>;

export type DeleteResult = Result<Success>;

export type GetInboxResult = Result<EverythingData<List<Post | Comment>>>;

export type MarkReadResult = Result<Success>;

export interface VoteOptions {
    id: Id
    direction: VoteDirection
}

export interface SaveOptions {
    id: Id
    save: boolean
}

export interface HideOptions {
    id: Id
    hide: boolean
}

export interface SubscribeOptions {
    group: Name
    action: SubscribeAction
}

export interface SubmitPostOptions {
    group: Name
    title: string
    text?: string
    url?: string
}

export interface SubmitCommentOptions {
    parentId: Id
    text: string
}

export interface EditOptions {
    id: Id
    text: string
}

export interface DeleteOptions {
    id: Id
}

export interface GetInboxOptions {
    where: InboxWhere
    limit?: Limit
    page?: Page
}

export interface MarkReadOptions {
    ids: Id[]
}

export interface IService {
    init(options?: ServiceOptions): IService
    getGroup(getGroupOptions: GetGroupOptions): Promise<GetGroupResult>
    getPost(getPostOptions: GetPostOptions): Promise<GetPostResult>
    getUser(getUserOptions: GetUserOptions): Promise<GetUserResult>
    getPosts(getPostsOptions: GetPostsOptions): Promise<GetPostsResult>
    getUserDetails(getUserDetailsOptions: GetUserDetailsOptions): Promise<GetUserDetailsResult>
    getNestedComments(getNestedCommentOptions: GetNestedCommentsOptions): Promise<GetNestedCommentsResult>
    autocomplete(autocompleteOptions: AutocompleteOptions): Promise<AutocompleteResult>
    search(searchOptions: SearchOptions): Promise<SearchResult>
    vote(voteOptions: VoteOptions): Promise<VoteResult>
    save(saveOptions: SaveOptions): Promise<SaveResult>
    hide?(hideOptions: HideOptions): Promise<HideResult>
    subscribe(subscribeOptions: SubscribeOptions): Promise<SubscribeResult>
    submitPost(submitPostOptions: SubmitPostOptions): Promise<SubmitPostResult>
    submitComment(submitCommentOptions: SubmitCommentOptions): Promise<SubmitCommentResult>
    edit(editOptions: EditOptions): Promise<EditResult>
    delete(deleteOptions: DeleteOptions): Promise<DeleteResult>
    getMe(): Promise<GetMeResult>
    getInbox(getInboxOptions: GetInboxOptions): Promise<GetInboxResult>
    markRead?(markReadOptions: MarkReadOptions): Promise<MarkReadResult>
}

const unimplemented = <T>(): Promise<Result<T>> => Promise.resolve(new Unimplemented())

/** Default `IService` implementation; override methods adapters support. */
export abstract class BaseService implements IService {
    options?: ServiceOptions

    init(options?: ServiceOptions): IService {
        this.options = options
        return this
    }

    getGroup(_getGroupOptions: GetGroupOptions): Promise<GetGroupResult> {
        return unimplemented()
    }

    getPost(_getPostOptions: GetPostOptions): Promise<GetPostResult> {
        return unimplemented()
    }

    getUser(_getUserOptions: GetUserOptions): Promise<GetUserResult> {
        return unimplemented()
    }

    getPosts(_getPostsOptions: GetPostsOptions): Promise<GetPostsResult> {
        return unimplemented()
    }

    getUserDetails(_getUserDetailsOptions: GetUserDetailsOptions): Promise<GetUserDetailsResult> {
        return unimplemented()
    }

    getNestedComments(_getNestedCommentOptions: GetNestedCommentsOptions): Promise<GetNestedCommentsResult> {
        return unimplemented()
    }

    autocomplete(_autocompleteOptions: AutocompleteOptions): Promise<AutocompleteResult> {
        return unimplemented()
    }

    search(_searchOptions: SearchOptions): Promise<SearchResult> {
        return unimplemented()
    }

    vote(_voteOptions: VoteOptions): Promise<VoteResult> {
        return unimplemented()
    }

    save(_saveOptions: SaveOptions): Promise<SaveResult> {
        return unimplemented()
    }

    hide(_hideOptions: HideOptions): Promise<HideResult> {
        return unimplemented()
    }

    subscribe(_subscribeOptions: SubscribeOptions): Promise<SubscribeResult> {
        return unimplemented()
    }

    submitPost(_submitPostOptions: SubmitPostOptions): Promise<SubmitPostResult> {
        return unimplemented()
    }

    submitComment(_submitCommentOptions: SubmitCommentOptions): Promise<SubmitCommentResult> {
        return unimplemented()
    }

    edit(_editOptions: EditOptions): Promise<EditResult> {
        return unimplemented()
    }

    delete(_deleteOptions: DeleteOptions): Promise<DeleteResult> {
        return unimplemented()
    }

    getMe(): Promise<GetMeResult> {
        return unimplemented()
    }

    getInbox(_getInboxOptions: GetInboxOptions): Promise<GetInboxResult> {
        return unimplemented()
    }

    markRead(_markReadOptions: MarkReadOptions): Promise<MarkReadResult> {
        return unimplemented()
    }
}
