export class BaseRepository {
  constructor(model) {
    this.model = model;
  }

  createDocument(data) {
    return this.model.create(data);
  }

  findAllDocuments() {
    return this.model.find();
  }
  findOneDocument(filter, select = {}) {
    return this.model.findOne(filter, select);
  }
  findDocumentById(id) {
    return this.model.findById(id);
  }
  paginateAndSort(filter={},page,sort,limit){
    const skip=(page-1)*limit;
    return this.model.find(filter).sort(sort).skip(skip).limit(limit);
  }
  updateDocument(filters, data, options = { new: true, runValidators: true }) {
    return this.model.updateOne(filters, data, options);
  }

  updateWithId(id, data, options = { new: true, runValidators: true }) {
    return this.model.findByIdAndUpdate(id, data, options);
  }

  updateOne(filter, data, options = { new: true, runValidators: true }) {
    return this.model.findOneAndUpdate(filter, data, options);
  }
  updateManyDocuments(filter, data , options = { new: true, runValidators: true }) {
    return this.model.updateMany(filter, data, options);
  }
  replaceWithId(id, data, options = { new: true, runValidators: true }) {
    return this.model.findOneAndReplace({ _id: id }, data, options);
  }

  deleteDocument(id) {
    return this.model.findByIdAndDelete(id);
  }
deleteManyDocuments(filter){
  return this.model.deleteMany(filter);
}
  findByAggregate(pipeline = []) {
    return this.model.aggregate(pipeline);
  }
}

// export default new BaseRepository();
