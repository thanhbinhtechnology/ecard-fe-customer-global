/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CreateCardTemplateDto = {
    /**
     * Template name
     */
    name: string;
    /**
     * Template description
     */
    description?: string;
    /**
     * Template category
     */
    category?: CreateCardTemplateDto.category;
    /**
     * Thumbnail URL
     */
    thumbnailUrl?: string;
    /**
     * Template status
     */
    status?: CreateCardTemplateDto.status;
    /**
     * Template visibility
     */
    visibility?: CreateCardTemplateDto.visibility;
    /**
     * Template design data (Canva-style JSON)
     */
    dataJson: Record<string, any>;
    /**
     * Template version
     */
    version?: number;
};
export namespace CreateCardTemplateDto {
    /**
     * Template category
     */
    export enum category {
        WEDDING = 'wedding',
        BIRTHDAY = 'birthday',
        BUSINESS = 'business',
        NEW_YEAR = 'new_year',
        CHRISTMAS = 'christmas',
        ANNIVERSARY = 'anniversary',
        THANK_YOU = 'thank_you',
        INVITATION = 'invitation',
        OTHER = 'other',
    }
    /**
     * Template status
     */
    export enum status {
        DRAFT = 'draft',
        PUBLISHED = 'published',
        ARCHIVED = 'archived',
    }
    /**
     * Template visibility
     */
    export enum visibility {
        PUBLIC = 'public',
        BUSINESS_PRIVATE = 'business_private',
    }
}

