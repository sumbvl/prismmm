from django.contrib import admin
from .models import (
    Album,
    Artist,
    FollowedArtist,
    LikedSong,
    PlayHistory,
    Playlist,
    PlaylistTrack,
    Song,
)

admin.site.register([
    Album,
    Artist,
    FollowedArtist,
    LikedSong,
    PlayHistory,
    Playlist,
    PlaylistTrack,
    Song,
])