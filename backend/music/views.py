from rest_framework import filters, generics
from .models import Song
from .serializers import SongSerializer


class SongListView(generics.ListAPIView):
    queryset = (
        Song.objects
        .select_related("album")
        .prefetch_related("artists")
        .order_by("id")
    )
    serializer_class = SongSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ["title", "artists__name", "album__title"]