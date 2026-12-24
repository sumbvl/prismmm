from rest_framework import serializers
from .models import Song


class SongSerializer(serializers.ModelSerializer):
    artists = serializers.StringRelatedField(many=True)
    album = serializers.StringRelatedField()

    class Meta:
        model = Song
        fields = [
            "id",
            "title",
            "artists",
            "album",
            "audio_file",
            "cover_art",
            "duration_seconds",
        ]