# backend/event_route.py

from flask import Blueprint, Response, request, send_from_directory
from gen_ai_module.text_generation.stream_llm import stream_text_and_audio

event_bp = Blueprint("event_bp", __name__)


@event_bp.route("/event/stream-both", methods=["POST"])
def stream_both():
    """
    Streams text and audio info to the frontend.

    Each chunk coming from stream_text_and_audio is a string like:
      TEXT::<stuff>\n
      AUDIO::/audio/<file>.mp3\n

    We MUST encode to bytes for Flask/Werkzeug.
    """
    data = request.json or {}
    event_name = data.get("event", "").strip()

    if not event_name:
        # immediate small error text response if event is missing
        def bad_request_gen():
            msg = "TEXT::No event name received from frontend.\n"
            yield msg.encode("utf-8")

        return Response(bad_request_gen(), mimetype="text/plain")

    def generate():
        try:
            for chunk in stream_text_and_audio(event_name):
                # Ensure bytes
                if isinstance(chunk, bytes):
                    yield chunk
                else:
                    yield chunk.encode("utf-8")
        except Exception as e:
            # Never crash the streaming; send a helpful message instead
            err_msg = f"TEXT::Sorry, something went wrong while generating the story: {e}\n"
            yield err_msg.encode("utf-8")

    return Response(generate(), mimetype="text/plain")


@event_bp.route("/audio/<filename>")
def serve_audio(filename):
    """
    Serves the generated MP3 files from outputs_audio.
    """
    return send_from_directory("outputs_audio", filename)
