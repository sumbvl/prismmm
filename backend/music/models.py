from django.conf import settings
from django.db import models


class Artist(models.Model):
    name = models.CharField(max_length=120, unique=True)
    monthly_listeners = models.PositiveBigIntegerField(default=0)
    bio = models.TextField(blank=True)

    def __str__(self):
        return self.name


class Album(models.Model):
    title = models.CharField(max_length=150)
    release_date = models.DateField(null=True, blank=True)
    cover_art = models.FileField(
        upload_to="covers/albums/",
        blank=True,
    )

    def __str__(self):
        return self.title


class Song(models.Model):
    title = models.CharField(max_length=150)
    album = models.ForeignKey(
        Album,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="songs",
    )
    artists = models.ManyToManyField(
        Artist,
        related_name="songs",
    )
    audio_file = models.FileField(upload_to="songs/")
    cover_art = models.FileField(
        upload_to="covers/songs/",
        blank=True,
    )
    duration_seconds = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title


class Playlist(models.Model):
    name = models.CharField(max_length=150)
    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="playlists",
    )
    description = models.TextField(blank=True)
    cover_art = models.FileField(
        upload_to="covers/playlists/",
        blank=True,
    )
    songs = models.ManyToManyField(
        Song,
        through="PlaylistTrack",
        related_name="playlists",
    )
    is_public = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name


class PlaylistTrack(models.Model):
    playlist = models.ForeignKey(
        Playlist,
        on_delete=models.CASCADE,
        related_name="tracks",
    )
    song = models.ForeignKey(
        Song,
        on_delete=models.CASCADE,
        related_name="playlist_tracks",
    )
    position = models.PositiveIntegerField(default=0)
    added_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["position"]
        constraints = [
            models.UniqueConstraint(
                fields=["playlist", "song"],
                name="unique_song_per_playlist",
            )
        ]

    def __str__(self):
        return f"{self.song} in {self.playlist}"


class LikedSong(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="liked_songs",
    )
    song = models.ForeignKey(
        Song,
        on_delete=models.CASCADE,
        related_name="likes",
    )
    liked_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["user", "song"],
                name="unique_liked_song_per_user",
            )
        ]

    def __str__(self):
        return f"{self.user} likes {self.song}"


class FollowedArtist(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="followed_artists",
    )
    artist = models.ForeignKey(
        Artist,
        on_delete=models.CASCADE,
        related_name="followers",
    )
    followed_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["user", "artist"],
                name="unique_artist_follow_per_user",
            )
        ]

    def __str__(self):
        return f"{self.user} follows {self.artist}"


class PlayHistory(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="play_history",
    )
    song = models.ForeignKey(
        Song,
        on_delete=models.CASCADE,
        related_name="play_history",
    )
    played_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-played_at"]

    def __str__(self):
        return f"{self.user} played {self.song}"