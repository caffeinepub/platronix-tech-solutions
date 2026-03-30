import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

actor {
  type Inquiry = {
    name : Text;
    email : Text;
    phone : Text;
    company : Text;
    message : Text;
  };

  module Inquiry {
    public func compare(inquiry1 : Inquiry, inquiry2 : Inquiry) : Order.Order {
      switch (Text.compare(inquiry1.name, inquiry2.name)) {
        case (#equal) { Text.compare(inquiry1.email, inquiry2.email) };
        case (order) { order };
      };
    };
  };

  type InquiryId = Nat;

  let inquiries = Map.empty<InquiryId, Inquiry>();
  var nextInquiryId = 0;

  func getInquiryInternal(id : InquiryId) : Inquiry {
    switch (inquiries.get(id)) {
      case (null) { Runtime.trap("Inquiry does not exist.") };
      case (?inquiry) { inquiry };
    };
  };

  func isAdmin(caller : Principal) : Bool {
    caller == Principal.fromText("dgyji-xpmne-htfhq-milju-pfeae-nrsa6-xd6yr-n4l2b-vttl4-xbxge-aaaap");
  };

  // Inquiry Management
  // Supports submitting a new inquiry.
  // Gets a inquiry by id.
  // Gets all inquiries sorted by name and email in inverse order.

  public shared ({ caller }) func submitInquiry(inquiry : Inquiry) : async InquiryId {
    let inquiryId = nextInquiryId;
    inquiries.add(inquiryId, inquiry);
    nextInquiryId += 1;
    inquiryId;
  };

  public query ({ caller }) func getInquiry(id : InquiryId) : async Inquiry {
    if (not isAdmin(caller)) { Runtime.trap("Unauthorized") };
    getInquiryInternal(id);
  };

  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    if (not isAdmin(caller)) { Runtime.trap("Unauthorized") };
    inquiries.values().toArray().sort().reverse();
  };
};
