import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Int "mo:core/Int";

module {
  type OldMovie = {
    tmdbId : Text;
    title : Text;
    genre : Text;
    trailerUrl : Text;
  };

  type OldUserData = {
    watchlist : List.List<Text>;
    favourites : List.List<Text>;
    recentlyWatched : List.List<(Text, Int)>;
  };

  type OldUserProfile = {
    name : Text;
  };

  type OldActor = {
    movies : Map.Map<Text, OldMovie>;
    userProfiles : Map.Map<Principal, OldUserProfile>;
    users : Map.Map<Principal, OldUserData>;
  };

  // New types match the main actor module
  type NewMovie = {
    tmdbId : Text;
    title : Text;
    genre : Text;
    trailerUrl : Text;
  };

  type NewUserData = {
    watchlist : List.List<Text>;
    favourites : List.List<Text>;
    recentlyWatched : List.List<(Text, Int)>;
  };

  type NewUserProfile = {
    name : Text;
    avatarUrl : Text;
    bio : Text;
  };

  type NewActor = {
    movies : Map.Map<Text, NewMovie>;
    userProfiles : Map.Map<Principal, NewUserProfile>;
    users : Map.Map<Principal, NewUserData>;
  };

  public func run(old : OldActor) : NewActor {
    let newUserProfiles = old.userProfiles.map<Principal, OldUserProfile, NewUserProfile>(
      func(_principal, oldProfile) {
        {
          oldProfile with
          avatarUrl = "";
          bio = "";
        };
      }
    );
    { old with userProfiles = newUserProfiles };
  };
};
