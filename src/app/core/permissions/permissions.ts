export const PERMISSIONS = {

    DASHBOARD_VIEW: 'dashboard.view',

    POSTS_VIEW: 'posts.view',
    POSTS_CREATE: 'posts.create',
    POSTS_EDIT: 'posts.edit',
    POSTS_DELETE: 'posts.delete',

    CATEGORIES_VIEW: 'categories.view',
    CATEGORIES_CREATE: 'categories.create',
    CATEGORIES_EDIT: 'categories.edit',
    CATEGORIES_DELETE: 'categories.delete',

    TAGS_VIEW: 'tags.view',
    TAGS_CREATE: 'tags.create',
    TAGS_EDIT: 'tags.edit',
    TAGS_DELETE: 'tags.delete',

    MEDIA_VIEW: 'media.view',
    MEDIA_UPLOAD: 'media.upload',
    MEDIA_EDIT: 'media.edit',
    MEDIA_DELETE: 'media.delete',

    PODCAST_VIEW: 'podcast.view',
    PODCAST_CREATE: 'podcast.create',
    PODCAST_EDIT: 'podcast.edit',
    PODCAST_DELETE: 'podcast.delete',

    PODCAST_CATEGORY_VIEW: 'podcast-category.view',
    PODCAST_CATEGORY_CREATE: 'podcast-category.create',
    PODCAST_CATEGORY_EDIT: 'podcast-category.edit',
    PODCAST_CATEGORY_DELETE: 'podcast-category.delete',

    PODCAST_TAGS_VIEW: 'podcast-tags.view',
    PODCAST_TAGS_CREATE: 'podcast-tags.create',
    PODCAST_TAGS_EDIT: 'podcast-tags.edit',
    PODCAST_TAGS_DELETE: 'podcast-tags.delete',

    SERVICES_VIEW: 'services.view',
    SERVICES_CREATE: 'services.create',
    SERVICES_EDIT: 'services.edit',
    SERVICES_DELETE: 'services.delete',

    CAREERS_VIEW: 'careers.view',
    CAREERS_CREATE: 'careers.create',
    CAREERS_EDIT: 'careers.edit',
    CAREERS_DELETE: 'careers.delete',

    FORMS_VIEW: 'forms.view',
    FORMS_CREATE: 'forms.create',
    FORMS_EDIT: 'forms.edit',
    FORMS_DELETE: 'forms.delete',

    COMMENTS_VIEW: 'comments.view',
    COMMENTS_EDIT: 'comments.edit',
    COMMENTS_DELETE: 'comments.delete',

    USERS_VIEW: 'users.view',
    USERS_CREATE: 'users.create',
    USERS_EDIT: 'users.edit',
    USERS_DELETE: 'users.delete',

    ANNOUNCEMENTS_VIEW: 'announcements.view',
    ANNOUNCEMENTS_CREATE: 'announcements.create',
    ANNOUNCEMENTS_EDIT: 'announcements.edit',
    ANNOUNCEMENTS_DELETE: 'announcements.delete',

    CLIENTINSIGHT_VIEW: 'clientinsight_view',
    CLIENTINSIGHT_CREATE: 'clientinsight_create',
    CLIENTINSIGHT_EDIT: 'clientinsight_edit',
    CLIENTINSIGHT_DELETE: 'clientinsight_delete',

    FAQS_VIEW: 'faqs.view',
    FAQS_CREATE: 'faqs.create',
    FAQS_EDIT: 'faqs.edit',
    FAQS_DELETE: 'faqs.delete',

    PROJECTS_VIEW: 'projects.view',
    PROJECTS_CREATE: 'projects.create',
    PROJECTS_EDIT: 'projects.edit',
    PROJECTS_DELETE: 'projects.delete',

    SETTINGS_VIEW: 'settings.view',
    SETTINGS_EDIT: 'settings.edit'

} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

export interface RbacModule {
    name: string;
    permissions: Permission[];
}

export const RBAC_MODULES: RbacModule[] = [

    {
        name: 'Dashboard',
        permissions: [PERMISSIONS.DASHBOARD_VIEW]
    },
    {
        name: 'Posts',
        permissions: [
            PERMISSIONS.POSTS_VIEW,
            PERMISSIONS.POSTS_CREATE,
            PERMISSIONS.POSTS_EDIT,
            PERMISSIONS.POSTS_DELETE
        ]
    },
    {
        name: 'Categories',
        permissions: [
            PERMISSIONS.CATEGORIES_VIEW,
            PERMISSIONS.CATEGORIES_CREATE,
            PERMISSIONS.CATEGORIES_EDIT,
            PERMISSIONS.CATEGORIES_DELETE
        ]
    },
    {
        name: 'Tags',
        permissions: [
            PERMISSIONS.TAGS_VIEW,
            PERMISSIONS.TAGS_CREATE,
            PERMISSIONS.TAGS_EDIT,
            PERMISSIONS.TAGS_DELETE
        ]
    },
    {
        name: 'Media',
        permissions: [
            PERMISSIONS.MEDIA_VIEW,
            PERMISSIONS.MEDIA_UPLOAD,
            PERMISSIONS.MEDIA_EDIT,
            PERMISSIONS.MEDIA_DELETE
        ]
    },
    {
        name: 'Podcasts',
        permissions: [
            PERMISSIONS.PODCAST_VIEW,
            PERMISSIONS.PODCAST_CREATE,
            PERMISSIONS.PODCAST_EDIT,
            PERMISSIONS.PODCAST_DELETE,

            PERMISSIONS.PODCAST_CATEGORY_VIEW,
            PERMISSIONS.PODCAST_CATEGORY_CREATE,
            PERMISSIONS.PODCAST_CATEGORY_EDIT,
            PERMISSIONS.PODCAST_CATEGORY_DELETE,

            PERMISSIONS.PODCAST_TAGS_VIEW,
            PERMISSIONS.PODCAST_TAGS_CREATE,
            PERMISSIONS.PODCAST_CATEGORY_EDIT,
            PERMISSIONS.PODCAST_CATEGORY_DELETE
        ]
    },
    {
        name: 'Services',
        permissions: [
            PERMISSIONS.SERVICES_VIEW,
            PERMISSIONS.SERVICES_EDIT,
            PERMISSIONS.SERVICES_CREATE,
            PERMISSIONS.SERVICES_DELETE
        ]
    },
    {
        name: 'Careers',
        permissions: [
            PERMISSIONS.CAREERS_VIEW,
            PERMISSIONS.CAREERS_CREATE,
            PERMISSIONS.CAREERS_EDIT,
            PERMISSIONS.CAREERS_DELETE
        ]
    },
    {
        name: 'Forms',
        permissions: [
            PERMISSIONS.FORMS_VIEW,
            PERMISSIONS.FORMS_CREATE,
            PERMISSIONS.FORMS_EDIT,
            PERMISSIONS.FORMS_DELETE
        ]
    },
    {
        name: 'Comments',
        permissions: [
            PERMISSIONS.COMMENTS_VIEW,
            PERMISSIONS.COMMENTS_EDIT,
            PERMISSIONS.COMMENTS_DELETE
        ]
    },
    {
        name: 'Users',
        permissions: [
            PERMISSIONS.USERS_VIEW,
            PERMISSIONS.USERS_CREATE,
            PERMISSIONS.USERS_EDIT,
            PERMISSIONS.USERS_DELETE
        ]
    },
    {
        name: 'Announcements',
        permissions: [
            PERMISSIONS.ANNOUNCEMENTS_VIEW,
            PERMISSIONS.ANNOUNCEMENTS_CREATE,
            PERMISSIONS.ANNOUNCEMENTS_EDIT,
            PERMISSIONS.ANNOUNCEMENTS_DELETE
        ]
    },
    {
        name: 'Client Insights',
        permissions: [
            PERMISSIONS.CLIENTINSIGHT_VIEW,
            PERMISSIONS.CLIENTINSIGHT_CREATE,
            PERMISSIONS.CLIENTINSIGHT_EDIT,
            PERMISSIONS.CLIENTINSIGHT_DELETE
        ]
    },
    {
        name: 'FAQs',
        permissions: [
            PERMISSIONS.FAQS_VIEW,
            PERMISSIONS.FAQS_EDIT,
            PERMISSIONS.FAQS_CREATE,
            PERMISSIONS.FAQS_DELETE
        ]
    },
    {
        name: 'Projects',
        permissions: [
            PERMISSIONS.PROJECTS_VIEW,
            PERMISSIONS.PROJECTS_CREATE,
            PERMISSIONS.PROJECTS_EDIT,
            PERMISSIONS.PROJECTS_DELETE
        ]
    },
    {
        name: 'Settings',
        permissions: [
            PERMISSIONS.SETTINGS_VIEW,
            PERMISSIONS.SETTINGS_EDIT
        ]
    }
];