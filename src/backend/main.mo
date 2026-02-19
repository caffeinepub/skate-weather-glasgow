import OutCall "http-outcalls/outcall";

actor {
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  public shared ({ caller }) func shouldYouGoSkatingToday() : async Text {
    let url = "https://api.open-meteo.com/v1/forecast?latitude=55.9333&longitude=-4.0833&current=temperature_2m,weathercode,precipitation,cloudcover,wind_speed_10m";
    await OutCall.httpGetRequest(url, [], transform);
  };
};
